import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Flame,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Layers,
  RotateCcw,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Play,
  BarChart3,
  Calculator,
  Scale,
  Search,
  FlaskConical,
  Zap,
  Dna,
  Leaf,
} from 'lucide-react';
import { useUserStore } from '@/features/gamification/useUserStore';
import { getLevelInfo } from '@/config/gamification';
import { ACHIEVEMENTS } from '@/config/achievements';
import {
  loadStoredLeitnerCards,
  getLeitnerBoxStats,
  getDueReviewCards,
  type LeitnerCard,
} from '@/engine/review/leitner';
import { detectWeakTopics, type WeakTopicReport } from '@/engine/review/weakTopics';
import { Button, SegmentIndicator, SlideSwap } from '@/design-system';
import { sound } from '@/lib/audio';
import { assetUrl } from '@/lib/utils';
import { getCurriculum, type Grade } from '@/content/curriculum';
import { SKILLS, getSkillsByGrade, type Skill } from '@/content/skills';
import { useActiveSubject } from '@/content/subjects';
import type { CompletedNodeData } from '@/engine/progress/progressRepo';

const CATEGORY_MAP: Record<
  Skill['category'],
  { label: string; bg: string; text: string; border: string; icon: React.ElementType }
> = {
  'ly-thuyet': { label: 'Lý thuyết', bg: 'bg-[var(--slate-subtle)]', text: 'text-[var(--slate-fg)]', border: 'border-[var(--slate)]', icon: BookOpen },
  'tinh-toan': { label: 'Tính toán', bg: 'bg-[var(--chem-subtle)]', text: 'text-[var(--chem-fg)]', border: 'border-[var(--chem)]', icon: Calculator },
  'phuong-trinh': { label: 'Phương trình', bg: 'bg-[var(--phy-subtle)]', text: 'text-[var(--phy-fg)]', border: 'border-[var(--phy)]', icon: Scale },
  'nhan-biet': { label: 'Nhận biết', bg: 'bg-[var(--bio-subtle)]', text: 'text-[var(--bio-fg)]', border: 'border-[var(--bio)]', icon: Search },
  'thi-nghiem': { label: 'Thí nghiệm', bg: 'bg-[var(--warn-subtle)]', text: 'text-[var(--warn-fg)]', border: 'border-[var(--warn)]', icon: FlaskConical },
};

export const ProgressPage: React.FC = () => {
  const navigate = useNavigate();
  const { xp, streak, completedNodes, achievements } = useUserStore();
  const { subject: activeSubject } = useActiveSubject();
  const isPhysics = activeSubject === 'physics';
  const isBio = activeSubject === 'bio';

  // Grade selection (Duolingo Course switcher style)
  const [selectedGrade, setSelectedGrade] = useState<Grade>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('chem_active_grade') : null;
    if (saved && ['6', '7', '8', '9'].includes(saved)) {
      const g = parseInt(saved, 10) as Grade;
      if (isBio && [6, 7, 8].includes(g)) return g;
      if (isPhysics && [8, 9].includes(g)) return g;
      if (!isBio && !isPhysics && [8, 9].includes(g)) return g;
    }
    return isBio ? 8 : isPhysics ? 9 : 8;
  });
  const [leitnerCards, setLeitnerCards] = useState<LeitnerCard[]>([]);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('chem_active_grade') : null;
    const g = saved ? (parseInt(saved, 10) as Grade) : null;
    if (activeSubject === 'bio') {
      if (g && [6, 7, 8].includes(g)) {
        setSelectedGrade(g);
      } else {
        setSelectedGrade(8);
      }
    } else if (activeSubject === 'physics') {
      if (g && [8, 9].includes(g)) {
        setSelectedGrade(g);
      } else {
        setSelectedGrade(9);
      }
    } else {
      if (g && [8, 9].includes(g)) {
        setSelectedGrade(g);
      } else {
        setSelectedGrade(8);
      }
    }
  }, [activeSubject]);

  useEffect(() => {
    setLeitnerCards(loadStoredLeitnerCards());
  }, []);

  const levelInfo = getLevelInfo(xp);
  const completedList = Object.values(completedNodes);
  const totalCompleted = completedList.length;

  const avgAccuracy =
    totalCompleted > 0
      ? Math.round(
          (completedList.reduce((acc, c) => acc + c.accuracy, 0) /
            totalCompleted) *
            100
        )
      : 100;

  const unlockedAchievementsCount = ACHIEVEMENTS.filter(
    (a) => (achievements[a.id] ?? 0) >= a.maxProgress
  ).length;

  const boxStats = useMemo(() => getLeitnerBoxStats(leitnerCards), [leitnerCards]);
  const dueCards = useMemo(() => getDueReviewCards(leitnerCards), [leitnerCards]);

  // ── Per-Grade Curriculum & Stats Calculation ──
  const selectedCurriculum = useMemo(() => getCurriculum(selectedGrade, activeSubject), [selectedGrade, activeSubject]);

  const allGradeLessons = useMemo(() => {
    return selectedCurriculum.chapters.flatMap((ch) => ch.lessons);
  }, [selectedCurriculum]);

  const allGradeNodes = useMemo(() => {
    return allGradeLessons.flatMap((l) =>
      l.nodes.map((n) => ({ lessonId: l.id, node: n, lessonReady: l.ready }))
    );
  }, [allGradeLessons]);

  const completedGradeNodeEntries = useMemo(() => {
    const prefix = isBio ? `bio-g${selectedGrade}-` : isPhysics ? `phy-g${selectedGrade}-` : `g${selectedGrade}-`;
    return Object.entries(completedNodes).filter(([key]) => key.startsWith(prefix));
  }, [completedNodes, selectedGrade, isPhysics, isBio]);

  const completedGradeCount = completedGradeNodeEntries.length;
  const totalGradeNodeCount = allGradeNodes.length;
  const gradeCompletionPercent =
    totalGradeNodeCount > 0
      ? Math.round((completedGradeCount / totalGradeNodeCount) * 100)
      : 0;

  const gradeAccuracy = useMemo(() => {
    if (completedGradeNodeEntries.length === 0) return 0;
    const sum = completedGradeNodeEntries.reduce(
      (acc, [, data]) => acc + (data?.accuracy ?? 0),
      0
    );
    return Math.round((sum / completedGradeNodeEntries.length) * 100);
  }, [completedGradeNodeEntries]);

  const completedGradeLessonsCount = useMemo(() => {
    return allGradeLessons.filter((lesson) => {
      return (
        lesson.nodes.length > 0 &&
        lesson.nodes.every((n) => !!completedNodes[`${lesson.id}:${n.id}`])
      );
    }).length;
  }, [allGradeLessons, completedNodes]);

  const readyGradeLessonsCount = useMemo(() => {
    return allGradeLessons.filter((l) => l.ready).length;
  }, [allGradeLessons]);

  // ── Dynamic Skills for the Selected Grade ──
  const gradeSkillsWithProgress = useMemo(() => {
    const skills = getSkillsByGrade(selectedGrade, activeSubject);
    return skills.map((skill) => {
      const lesson = allGradeLessons.find((l) => l.id === skill.lessonId);
      if (!lesson) {
        return {
          ...skill,
          lessonTitle: 'Đang chuẩn bị',
          status: 'Chưa học' as const,
          progress: 0,
          color: 'bg-slate-700',
          textColor: 'text-slate-500',
          lessonReady: false,
          firstNodeId: '',
        };
      }

      const lessonCompletedNodes = lesson.nodes
        .map((n) => completedNodes[`${lesson.id}:${n.id}`])
        .filter((n): n is CompletedNodeData => !!n);

      const isAllCompleted =
        lesson.nodes.length > 0 && lessonCompletedNodes.length === lesson.nodes.length;
      const isPartiallyCompleted = lessonCompletedNodes.length > 0 && !isAllCompleted;

      let status = 'Chưa bắt đầu';
      let progress = 0;
      let color = 'bg-slate-700';
      let textColor = 'text-slate-400';

      if (isAllCompleted) {
        const avgAcc =
          lessonCompletedNodes.reduce((a, b) => a + b.accuracy, 0) /
          lessonCompletedNodes.length;
        if (avgAcc >= 0.85) {
          status = 'Thành thạo (Cấp 3)';
          progress = 100;
          color = 'bg-[var(--ok)]';
          textColor = 'text-[var(--ok-fg)]';
        } else if (avgAcc >= 0.65) {
          status = 'Khá tốt (Cấp 2)';
          progress = Math.round(avgAcc * 100);
          color = 'bg-[var(--chem)]';
          textColor = 'text-[var(--chem-fg)]';
        } else {
          status = 'Cần củng cố';
          progress = Math.round(avgAcc * 100);
          color = 'bg-[var(--warn)]';
          textColor = 'text-[var(--warn-fg)]';
        }
      } else if (isPartiallyCompleted) {
        status = 'Đang rèn luyện';
        progress = Math.round((lessonCompletedNodes.length / lesson.nodes.length) * 60);
        color = 'bg-[var(--chem)]';
        textColor = 'text-[var(--chem-fg)]';
      } else if (lesson.ready) {
        status = 'Sẵn sàng học';
        progress = 10;
        color = 'bg-[var(--chem-subtle)]';
        textColor = 'text-[var(--chem-fg)]';
      } else {
        status = 'Đang biên soạn';
        progress = 0;
        color = 'bg-[var(--bg-muted)]';
        textColor = 'text-[var(--fg-subtle)]';
      }

      return {
        ...skill,
        lessonTitle: lesson.title,
        status,
        progress,
        color,
        textColor,
        lessonReady: lesson.ready,
        firstNodeId: lesson.nodes[0]?.id ?? '',
      };
    });
  }, [selectedGrade, activeSubject, allGradeLessons, completedNodes]);

  // Genuine weak topic detection derived from user's actual completed node accuracy
  const weakTopics: WeakTopicReport[] = useMemo(() => {
    const attempts = Object.entries(completedNodes).flatMap(([key, nodeData]) => {
      const lessonId = key.split(':')[0];
      const lessonSkills = SKILLS.filter((s) => s.lessonId === lessonId);
      if (lessonSkills.length === 0) return [];

      const totalPerSkill = 5;
      const correctPerSkill = Math.round(nodeData.accuracy * totalPerSkill);
      const wrongPerSkill = totalPerSkill - correctPerSkill;

      return lessonSkills.flatMap((skill) => [
        ...Array.from({ length: correctPerSkill }, () => ({
          skillId: skill.id,
          isCorrect: true,
          timestamp: nodeData.completedAt,
        })),
        ...Array.from({ length: wrongPerSkill }, () => ({
          skillId: skill.id,
          isCorrect: false,
          timestamp: nodeData.completedAt,
        })),
      ]);
    });
    return detectWeakTopics(attempts, 5, 0.7);
  }, [completedNodes]);

  // Weak topics of the currently selected grade
  const gradeWeakTopics = useMemo(() => {
    return weakTopics.filter((w) => w.skill.grade === selectedGrade);
  }, [weakTopics, selectedGrade]);

  return (
    <div className="space-y-6 pb-8">
      {/* 1. Page Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${
            isPhysics
              ? 'bg-[var(--phy-subtle)] border-[var(--phy)] text-[var(--phy-fg)]'
              : isBio
              ? 'bg-[var(--bio-subtle)] border-[var(--bio)] text-[var(--bio-fg)]'
              : 'bg-[var(--chem-subtle)] border-[var(--chem)] text-[var(--chem-fg)]'
          }`}>
            {isPhysics ? <Zap className="w-5 h-5" /> : isBio ? <Leaf className="w-5 h-5" /> : <BarChart3 className="w-5 h-5" />}
          </div>
          <div>
            <h1 className="text-xl font-black text-[var(--fg-default)]">
              {isPhysics ? 'Tiến trình & Kỹ năng Vật lý' : isBio ? 'Tiến trình & Kỹ năng Sinh học' : 'Tiến trình & Kỹ năng Hóa học'}
            </h1>
            <p className="text-xs text-[var(--fg-muted)] mt-0.5">
              {isPhysics
                ? 'Theo dõi tiến độ học SGK Vật lý, phân loại theo khối lớp và kỹ năng giải toán'
                : isBio
                ? 'Theo dõi tiến độ học SGK Sinh học, phân loại theo tế bào, cơ thể và đa dạng sinh giới'
                : 'Theo dõi tiến độ, phân loại theo từng khối lớp và rèn luyện các kỹ năng trọng tâm'}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Duolingo-style Grade Switcher Tabs */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <label className="text-xs font-black text-[var(--fg-default)] flex items-center gap-1.5">
            <GraduationCap className={`w-4 h-4 ${isPhysics ? 'text-[var(--phy-fg)]' : isBio ? 'text-[var(--bio-fg)]' : 'text-[var(--chem-fg)]'}`} />
            Chọn khối lớp theo dõi:
          </label>
          <span className={`text-[11px] font-bold ${isPhysics ? 'text-[var(--phy-fg)]' : isBio ? 'text-[var(--bio-fg)]' : 'text-[var(--chem-fg)]'}`}>
            Đang xem Lớp {selectedGrade}
          </span>
        </div>

        <div className="relative flex bg-[var(--bg-surface)] border border-[var(--border)] p-1.5 rounded-2xl">
          <SegmentIndicator
            activeKey={selectedGrade}
            className={`rounded-xl ${
              isPhysics
                ? 'bg-[var(--phy)] shadow-[0_3px_0_0_var(--phy-shade)]'
                : isBio
                ? 'bg-[var(--bio)] shadow-[0_3px_0_0_var(--bio-shade)]'
                : 'bg-[var(--chem)] shadow-[0_3px_0_0_var(--chem-shade)]'
            }`}
          />
          {([6, 7, 8, 9] as Grade[]).map((g) => {
            const isSelected = selectedGrade === g;
            return (
              <button
                key={g}
                data-active={isSelected || undefined}
                onClick={() => {
                  sound.playClick();
                  setSelectedGrade(g);
                }}
                className={`relative flex-1 py-2.5 text-xs font-black rounded-xl transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
                  isSelected
                    ? isPhysics
                      ? 'text-[var(--on-phy)]'
                      : isBio
                      ? 'text-[var(--on-bio)]'
                      : 'text-[var(--on-chem)]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg-default)] hover:bg-[var(--bg-muted)]'
                }`}
              >
                <span><span className="hidden sm:inline">{isPhysics ? 'Vật lý ' : isBio ? 'Sinh học ' : 'Hóa học '}</span>Lớp {g}</span>
                {isSelected && (
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isPhysics ? 'bg-[var(--on-phy)]' : isBio ? 'bg-[var(--on-bio)]' : 'bg-[var(--on-chem)]'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3–5 belong to the selected grade: slide in from its side */}
      <SlideSwap swapKey={selectedGrade} className="space-y-6">
      {/* 3. Grade Overview Card (Thông số riêng của khối lớp được chọn) */}
      <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-4 relative overflow-hidden">
        <div className="flex items-start justify-between relative z-10">
          <div className="space-y-1">
            <span className={`inline-block text-[11px] font-black px-2 py-0.5 rounded-lg border ${
              isPhysics
                ? 'text-[var(--phy-fg)] bg-[var(--phy-subtle)] border-[var(--phy)]'
                : isBio
                ? 'text-[var(--bio-fg)] bg-[var(--bio-subtle)] border-[var(--bio)]'
                : 'text-[var(--chem-fg)] bg-[var(--chem-subtle)] border-[var(--chem)]'
            }`}>
              {selectedCurriculum.title} · SGK Mới
            </span>
            <h2 className="text-lg font-black text-[var(--fg-default)]">
              Tiến độ hoàn thành Lớp {selectedGrade}
            </h2>
            <p className="text-xs text-[var(--fg-muted)] line-clamp-1">
              {isPhysics
                ? (selectedGrade === 9
                    ? 'Năng lượng cơ học, Ánh sáng, Điện, Điện từ & Năng lượng tái tạo'
                    : selectedCurriculum.chapters.map((c) => c.title).slice(0, 3).join(', '))
                : isBio
                ? (selectedGrade === 8
                    ? 'Cơ thể người: Vận động, Tuần hoàn, Hô hấp, Tiêu hóa, Thần kinh & Sinh thái học'
                    : selectedGrade === 7
                    ? 'Trao đổi chất & Chuyển hoá năng lượng, Sinh trưởng & Sinh sản ở sinh vật'
                    : 'Tế bào - đơn vị cơ sở của sự sống, Đa dạng thế giới sống')
                : (selectedGrade === 6
                    ? 'Chất quanh ta: Sự đa dạng của chất, Các thể của chất, Oxygen và Không khí'
                    : selectedGrade === 8
                    ? 'Phản ứng hóa học, Mol, Dung dịch và Các hợp chất vô cơ'
                    : selectedGrade === 7
                    ? 'Nguyên tử, Bảng tuần hoàn và Phân tử chất'
                    : 'Kim loại, Phi kim và Hợp chất hữu cơ')}
            </p>
          </div>

          <div className="text-right">
            <span className={`text-2xl font-black ${isPhysics ? 'text-[var(--phy-fg)]' : isBio ? 'text-[var(--bio-fg)]' : 'text-[var(--chem-fg)]'}`}>{gradeCompletionPercent}%</span>
            <span className="text-[11px] text-[var(--fg-subtle)] block font-bold">hoàn thành</span>
          </div>
        </div>

        {/* Master Progress Bar */}
        <div className="space-y-1.5 relative z-10">
          <div className="w-full bg-[var(--bg-canvas)] h-3 rounded-full overflow-hidden border border-[var(--border)] p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isPhysics
                  ? 'bg-[var(--phy)]'
                  : isBio
                  ? 'bg-[var(--bio)]'
                  : 'bg-[var(--chem)]'
              }`}
              style={{ width: `${Math.max(4, gradeCompletionPercent)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-bold text-[var(--fg-muted)] px-0.5">
            <span>Đã vượt qua {completedGradeCount}/{totalGradeNodeCount} chặng</span>
            <span>{totalGradeNodeCount - completedGradeCount} chặng còn lại</span>
          </div>
        </div>

        {/* 4 Per-Grade Specific Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 relative z-10">
          <div className="p-3 bg-[var(--bg-canvas)] border border-[var(--border)] rounded-2xl space-y-0.5 text-center">
            <span className="text-[11px] font-bold text-[var(--fg-subtle)] ">Chặng đã học</span>
            <div className="text-base font-black text-[var(--fg-default)]">
              {completedGradeCount}/{totalGradeNodeCount}
            </div>
          </div>

          <div className="p-3 bg-[var(--bg-canvas)] border border-[var(--border)] rounded-2xl space-y-0.5 text-center">
            <span className="text-[11px] font-bold text-[var(--fg-subtle)] ">Độ chính xác TB</span>
            <div className="text-base font-black text-[var(--ok-fg)]">
              {completedGradeCount > 0 ? `${gradeAccuracy}%` : 'Chưa học'}
            </div>
          </div>

          <div className="p-3 bg-[var(--bg-canvas)] border border-[var(--border)] rounded-2xl space-y-0.5 text-center">
            <span className="text-[11px] font-bold text-[var(--fg-subtle)] ">Bài hoàn thành</span>
            <div className={`text-base font-black ${isPhysics ? 'text-[var(--phy-fg)]' : isBio ? 'text-[var(--bio-fg)]' : 'text-[var(--chem-fg)]'}`}>
              {completedGradeLessonsCount}/{allGradeLessons.length}
            </div>
          </div>

          <div className="p-3 bg-[var(--bg-canvas)] border border-[var(--border)] rounded-2xl space-y-0.5 text-center">
            <span className="text-[11px] font-bold text-[var(--fg-subtle)] ">Bài có sẵn</span>
            <div className="text-base font-black text-[var(--gold-fg)]">
              {readyGradeLessonsCount}/{allGradeLessons.length}
            </div>
          </div>
        </div>

        {completedGradeCount === 0 && (
          <div className="p-4 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border)] flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left relative z-10">
            <img
              src={assetUrl('/assets/ui/empty-no-progress.webp')}
              alt="Chưa có tiến độ"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-md shrink-0 select-none pointer-events-none"
            />
            <div className="space-y-1">
              <h4 className="text-xs font-black text-[var(--fg-default)]">Bạn chưa bắt đầu học Lớp {selectedGrade}</h4>
              <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
                Nhấn "Mở bản đồ học Lớp {selectedGrade}" để làm bài đầu tiên và tích lũy XP cùng đá quý!
              </p>
            </div>
          </div>
        )}

        {/* Quick Action Navigation Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 relative z-10">
          <Button
            variant="primary"
            size="md"
            className="flex items-center justify-center gap-2"
            onClick={() => {
              sound.playClick();
              navigate(`/learn/${selectedGrade}`);
            }}
          >
            {isPhysics ? <Zap className="w-4 h-4" /> : isBio ? <Dna className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
            <span>MỞ BẢN ĐỒ HỌC LỚP {selectedGrade}</span>
          </Button>

          <Button
            variant="secondary"
            size="md"
            className="flex items-center justify-center gap-2"
            onClick={() => {
              sound.playClick();
              navigate('/practice');
            }}
          >
            <RotateCcw className="w-4 h-4" />
            <span>LUYỆN TẬP BÀI HỌC LỚP {selectedGrade}</span>
          </Button>
        </div>
      </div>

      {/* 4. Weak Topics of Selected Grade */}
      {gradeWeakTopics.length > 0 ? (
        <div className="p-4 bg-[var(--warn-subtle)] border border-[var(--warn)] rounded-3xl space-y-2.5">
          <div className="flex items-center gap-2 text-[var(--warn-fg)]">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <h2 className="text-xs font-black  ">
              Chủ đề cần củng cố ở Lớp {selectedGrade}
            </h2>
          </div>
          <p className="text-xs text-[var(--fg-muted)]">
            Hệ thống phát hiện bạn gặp khó khăn ở các dạng bài sau (&lt; 70% chính xác):
          </p>
          <div className="space-y-2">
            {gradeWeakTopics.map((item) => (
              <div
                key={item.skill.id}
                className="p-3 bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl flex items-center justify-between"
              >
                <div>
                  <h3 className="text-xs font-bold text-[var(--fg-default)]">{item.skill.name}</h3>
                  <p className="text-[11px] text-[var(--warn-fg)] mt-0.5 font-medium">
                    Độ chính xác: {Math.round(item.accuracy * 100)}% ({item.correctCount}/{item.totalAttempts} câu)
                  </p>
                </div>
                <button
                  onClick={() => {
                    sound.playClick();
                    navigate(`/learn/${item.skill.grade}`);
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-[var(--warn)] text-[var(--on-ink)] font-bold text-xs hover:bg-[var(--warn-hover)] flex items-center gap-1 transition cursor-pointer shadow-[0_2px_0_0_var(--warn-shade)] active:translate-y-0.5"
                >
                  Luyện ngay <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : completedGradeCount > 0 ? (
        <div className="p-4 bg-[var(--ok-subtle)] border border-[var(--ok)] rounded-3xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[var(--ok-subtle)] border border-[var(--ok)] flex items-center justify-center text-[var(--ok-fg)] shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-black text-[var(--ok-fg)]">
              Nắm vững kiến thức Lớp {selectedGrade}
            </h3>
            <p className="text-xs text-[var(--fg-muted)] mt-0.5">
              Hệ thống không phát hiện kỹ năng nào có độ chính xác dưới 70%. Bạn đang học rất chắc chắn!
            </p>
          </div>
        </div>
      ) : null}

      {/* 5. Mastered Skills of Selected Grade (Kỹ năng hóa học trọng tâm của từng lớp) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-extrabold text-[var(--fg-muted)] flex items-center gap-1.5">
            <TrendingUp className={`w-3.5 h-3.5 ${isPhysics ? 'text-[var(--phy-fg)]' : isBio ? 'text-[var(--bio-fg)]' : 'text-[var(--chem-fg)]'}`} />
            Kỹ năng {isPhysics ? 'Vật lý' : isBio ? 'Sinh học' : 'Hóa học'} trọng tâm · Lớp {selectedGrade} ({gradeSkillsWithProgress.length} kỹ năng)
          </h2>
          <span className="text-[11px] font-bold text-[var(--fg-subtle)]">
            Cập nhật theo tiến độ học
          </span>
        </div>

        <div className="space-y-3">
          {gradeSkillsWithProgress.map((skill) => {
            const cat = CATEGORY_MAP[skill.category] || CATEGORY_MAP['ly-thuyet'];
            const CatIcon = cat.icon;
            return (
              <div
                key={skill.id}
                className="p-4 bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl space-y-2.5 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-black px-2 py-0.5 rounded-md border ${cat.bg} ${cat.text} ${cat.border} flex items-center gap-1`}
                      >
                        <CatIcon className="w-3 h-3" />
                        <span>{cat.label}</span>
                      </span>
                      <span className="text-xs font-bold text-[var(--fg-subtle)]">
                        {skill.lessonTitle}
                      </span>
                    </div>

                    <h3 className="text-xs sm:text-sm font-black text-[var(--fg-default)]">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-[var(--fg-muted)] leading-relaxed font-normal">
                      {skill.description}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`text-xs font-black ${skill.textColor} block`}>
                      {skill.status}
                    </span>
                    {skill.lessonReady && skill.firstNodeId && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          navigate(`/play/${skill.lessonId}/${skill.firstNodeId}`);
                        }}
                        className="mt-1.5 px-2.5 py-1 bg-[var(--chem-subtle)] hover:bg-[var(--chem-subtle)] text-[var(--chem-fg)] border border-[var(--chem)] rounded-xl text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition active:scale-95"
                      >
                        <Play className="w-3 h-3 fill-[var(--chem-fg)] text-[var(--chem-fg)]" />
                        <span>Luyện tập</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-[var(--bg-canvas)] h-2 rounded-full overflow-hidden border border-[var(--border)]">
                  <div
                    className={`${skill.color} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${Math.max(4, skill.progress)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      </SlideSwap>

      {/* 6. Spaced Repetition (Leitner 5-Box Distribution) */}
      <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border)] rounded-3xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--chem-fg)]" />
            <h2 className="text-xs font-black text-[var(--fg-default)]">
              Hộp ghi nhớ Leitner (5 cấp độ)
            </h2>
          </div>
          <span className="text-[11px] font-bold text-[var(--fg-subtle)]">
            {dueCards.length} thẻ đến hạn
          </span>
        </div>

        {/* 5 Boxes Visualization */}
        <div className="grid grid-cols-5 gap-1.5 pt-1">
          {[
            { box: 1, label: '1 ngày', count: boxStats[1] || 0, color: 'bg-[var(--err-subtle)] text-[var(--err-fg)] border-[var(--err)]' },
            { box: 2, label: '2 ngày', count: boxStats[2] || 0, color: 'bg-[var(--warn-subtle)] text-[var(--warn-fg)] border-[var(--warn)]' },
            { box: 3, label: '4 ngày', count: boxStats[3] || 0, color: 'bg-[var(--gold-subtle)] text-[var(--gold-fg)] border-[var(--gold)]' },
            { box: 4, label: '7 ngày', count: boxStats[4] || 0, color: 'bg-[var(--chem-subtle)] text-[var(--chem-fg)] border-[var(--chem)]' },
            { box: 5, label: '14 ngày', count: boxStats[5] || 0, color: 'bg-[var(--ok-subtle)] text-[var(--ok-fg)] border-[var(--ok)]' },
          ].map((b) => (
            <div
              key={b.box}
              className={`p-2 rounded-xl border flex flex-col items-center justify-center text-center ${b.color}`}
            >
              <span className="text-[11px] font-black">Hộp {b.box}</span>
              <span className="text-base font-black my-0.5">{b.count}</span>
              <span className="text-[11px] opacity-75">{b.label}</span>
            </div>
          ))}
        </div>

        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={() => {
            sound.playClick();
            navigate('/practice');
          }}
          className="mt-2"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
          Vào luyện tập ({dueCards.length > 0 ? `${dueCards.length} câu cần ôn` : 'Luyện tập'})
        </Button>
      </div>

      {/* 7. Overall Account Stats Summary Grid */}
      <div className="space-y-2">
        <h2 className="text-xs font-extrabold text-[var(--fg-muted)] px-1 flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-[var(--phy-fg)]" />
          Tổng quan toàn tài khoản
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl space-y-1">
            <div className="flex items-center gap-1.5 text-[var(--gold-fg)] text-xs font-bold">
              <Sparkles className="w-4 h-4 fill-[var(--gold-fg)]" />
              Tổng kinh nghiệm
            </div>
            <div className="text-2xl font-black text-[var(--fg-default)]">{xp} XP</div>
            <div className="text-[11px] text-[var(--gold-fg)] font-medium">
              Cấp {levelInfo.level} · {levelInfo.progressPercent}% đến Cấp {levelInfo.level + 1}
            </div>
          </div>

          <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl space-y-1">
            <div className="flex items-center gap-1.5 text-[var(--warn-fg)] text-xs font-bold">
              <Flame className="w-4 h-4 fill-[var(--warn-fg)]" />
              Chuỗi ngày học
            </div>
            <div className="text-2xl font-black text-[var(--fg-default)]">{streak} ngày</div>
            <div className="text-[11px] text-[var(--warn-fg)] font-medium">
              {streak > 0 ? 'Đang duy trì ngọn lửa!' : 'Học hôm nay để thắp lửa!'}
            </div>
          </div>

          <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl space-y-1">
            <div className="flex items-center gap-1.5 text-[var(--ok-fg)] text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" />
              Độ chính xác chung
            </div>
            <div className="text-2xl font-black text-[var(--fg-default)]">{avgAccuracy}%</div>
            <div className="text-[11px] text-[var(--ok-fg)] font-medium">
              {totalCompleted > 0 ? `Dựa trên ${totalCompleted} chặng đã qua` : 'Chưa có dữ liệu'}
            </div>
          </div>

          <div className="p-4 bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl space-y-1">
            <div className="flex items-center gap-1.5 text-[var(--phy-fg)] text-xs font-bold">
              <Award className="w-4 h-4" />
              Huy hiệu đạt được
            </div>
            <div className="text-2xl font-black text-[var(--fg-default)]">
              {unlockedAchievementsCount}/{ACHIEVEMENTS.length}
            </div>
            <div className="text-[11px] text-[var(--phy-fg)] font-medium">
              Thành tựu Sci-Solve
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
