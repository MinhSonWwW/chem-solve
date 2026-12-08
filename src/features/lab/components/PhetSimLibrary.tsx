import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, ChevronLeft, ExternalLink, Lightbulb, Loader2, WifiOff, X } from 'lucide-react';
import {
  getPhetSims,
  phetEmbedUrl,
  phetPageUrl,
  phetThumbnailUrl,
  type PhetSim,
} from '@/content/phet/phetSims';
import { useActiveGrade } from '@/content/subjects';
import { getPhetOfflineProgress, isPhetSimAvailable, subscribePhetOfflineProgress } from '../phetOffline';
import { copyVi } from '@/copy/vi';
import { sound } from '@/lib/audio';

const ALL_GRADES = [6, 7, 8, 9] as const;

const EMPTY_HINT: Record<PhetSim['subject'], string> = {
  chem: 'PhET chưa có mô phỏng cho nội dung này (Hóa 9 chủ yếu là hóa hữu cơ). Bạn có thể làm thí nghiệm ở bàn thí nghiệm hóa học ảo phía trên.',
  physics: 'Bạn có thể thực hành với bàn lắp mạch điện ảo phía trên hoặc chọn lớp khác.',
  bio: 'PhET chưa có mô phỏng cho Sinh học lớp 6–7 (tế bào, vi sinh vật, thực vật, quang hợp). Bạn có thể quan sát tế bào bằng kính hiển vi ảo phía trên.',
};

export const PHET_ATTRIBUTION = 'Mô phỏng PhET · Đại học Colorado Boulder · giấy phép CC BY 4.0';

/** Can this sim be shown now? Online, or saved in the offline cache. Re-checked on network changes. */
function useSimAvailable(id: string) {
  const [available, setAvailable] = useState(true);
  useEffect(() => {
    let alive = true;
    const check = () => isPhetSimAvailable(id).then((ok) => alive && setAvailable(ok));
    check();
    window.addEventListener('online', check);
    window.addEventListener('offline', check);
    return () => {
      alive = false;
      window.removeEventListener('online', check);
      window.removeEventListener('offline', check);
    };
  }, [id]);
  return available;
}

/** How many sims are saved for offline use; hidden until the first download run starts. */
const PhetOfflineStatus: React.FC = () => {
  const { done, total, running, started } = useSyncExternalStore(subscribePhetOfflineProgress, getPhetOfflineProgress);
  if (!started) return null;
  const copy = copyVi.lab.phetOffline;
  if (done >= total) {
    return (
      <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--ok-fg)]">
        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden />
        {copy.ready(total)}
      </p>
    );
  }
  return (
    <div className="space-y-1.5">
      <p className="text-xs text-[var(--text-secondary)]">
        {running ? copy.downloading(done, total) : copy.paused(done, total)}
      </p>
      <div
        role="progressbar"
        aria-label={copy.label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        className="h-1.5 rounded-full bg-[var(--bg-surface-2)] overflow-hidden"
      >
        {/* scaleX, not width: the bar grows on the compositor */}
        <div
          className="h-full w-full origin-left rounded-full bg-[var(--subject-fill)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `scaleX(${total ? done / total : 0})` }}
        />
      </div>
    </div>
  );
};

/** Cards of PhET simulations for one subject + full-screen player (opened via `?sim=<id>`). */
export const PhetSimLibrary: React.FC<{ subject: PhetSim['subject'] }> = ({ subject }) => {
  const sims = useMemo(() => getPhetSims(subject), [subject]);
  const { grade: activeGrade } = useActiveGrade();
  // Always offer the four THCS grades so every subject tab looks the same;
  // grades without a suitable PhET sim show an explanation instead of disappearing.
  const grades = ALL_GRADES;
  const gradesWithSims = useMemo(() => new Set(sims.map((s) => s.grade)), [sims]);
  const [gradeFilter, setGradeFilter] = useState<number | 'all'>(() =>
    gradesWithSims.has(activeGrade) ? activeGrade : 'all'
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const openId = searchParams.get('sim');
  const openSim = sims.find((s) => s.id === openId) ?? null;

  if (sims.length === 0) return null;
  const visible = gradeFilter === 'all' ? sims : sims.filter((s) => s.grade === gradeFilter);

  const open = (id: string) => {
    sound.playClick();
    const next = new URLSearchParams(searchParams);
    next.set('sim', id);
    setSearchParams(next); // push, so the phone's back button closes the player
  };

  return (
    <section className="p-4 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] space-y-3">
      <div className="space-y-1">
        <h2 className="text-base font-black text-[var(--text-primary)]">Mô phỏng PhET</h2>
        <p className="text-xs text-[var(--text-secondary)]">
          Mô phỏng tương tác bằng tiếng Việt, chọn theo bài trong SGK. Mở web một lần khi có mạng là dùng được cả lúc mất mạng.
        </p>
      </div>
      <PhetOfflineStatus />

      <div className="flex gap-1.5 overflow-x-auto pb-0.5" role="tablist" aria-label="Lọc theo lớp">
        {(['all', ...grades] as const).map((g) => {
          const active = gradeFilter === g;
          return (
            <button
              key={g}
              role="tab"
              aria-selected={active}
              onClick={() => {
                sound.playClick();
                setGradeFilter(g);
              }}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-black border transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--subject-fill)] border-[var(--subject-edge)] text-white'
                  : g !== 'all' && !gradesWithSims.has(g)
                    ? 'bg-transparent border-dashed border-[var(--border)] text-[var(--text-tertiary)]'
                    : 'bg-[var(--bg-surface-2)] border-[var(--border)] text-[var(--text-secondary)]'
              }`}
            >
              {g === 'all' ? 'Tất cả' : `Lớp ${g}`}
            </button>
          );
        })}
      </div>

      {visible.length === 0 && gradeFilter !== 'all' && (
        <div className="p-3 rounded-2xl border border-dashed border-[var(--border)] text-xs text-[var(--text-secondary)] leading-relaxed">
          <p className="font-black text-[var(--text-primary)] mb-0.5">Lớp {gradeFilter} chưa có mô phỏng PhET phù hợp</p>
          <p>{EMPTY_HINT[subject]}</p>
        </div>
      )}

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {visible.map((s) => (
          <li key={s.id}>
            <button
              onClick={() => open(s.id)}
              className="w-full text-left p-2.5 rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border)] hover:border-[var(--border-strong)] flex gap-3 items-center cursor-pointer transition-colors active:translate-y-[1px]"
            >
              <img
                src={phetThumbnailUrl(s.id)}
                alt=""
                loading="lazy"
                width={80}
                height={53}
                className="w-20 h-[53px] shrink-0 rounded-lg object-cover bg-[var(--bg-canvas)] border border-[var(--border)]"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.visibility = 'hidden';
                }}
              />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-black text-[var(--text-primary)] leading-snug">{s.titleVi}</span>
                <span className="block text-xs text-[var(--text-tertiary)] mt-0.5">
                  Lớp {s.grade} · {s.lessonLabel}
                </span>
                <span className="block text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">{s.summary}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className="text-[11px] text-[var(--text-tertiary)]">
        {PHET_ATTRIBUTION} ·{' '}
        <a href="https://phet.colorado.edu" target="_blank" rel="noopener noreferrer" className="underline">
          phet.colorado.edu
        </a>
      </p>

      {openSim && (
        <PhetPlayer
          sim={openSim}
          siblings={openSim.lessonIds[0] ? sims.filter((s) => s.lessonIds.includes(openSim.lessonIds[0])) : []}
        />
      )}
    </section>
  );
};

/** Full-screen player. Closing goes back in history so the phone's back button behaves the same. */
export const PhetPlayer: React.FC<{
  sim: PhetSim;
  /** Other sims of the same lesson, shown as quick-switch chips. */
  siblings?: PhetSim[];
  /** Subtitle override, e.g. the lesson the student opened it from. */
  contextLabel?: string;
}> = ({ sim, siblings = [], contextLabel }) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const online = useSimAvailable(sim.id);
  const [loaded, setLoaded] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const openedAt = useRef(window.history.length);

  const close = () => {
    sound.playClick();
    if (window.history.length > 1 && openedAt.current > 1) {
      navigate(-1);
    } else {
      const next = new URLSearchParams(searchParams);
      next.delete('sim');
      setSearchParams(next, { replace: true });
    }
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={sim.titleVi}
      className="fixed inset-0 z-50 flex flex-col h-[100dvh] bg-[var(--bg-canvas)]"
    >
      <header className="safe-pt flex items-center gap-2 px-3 pb-2 border-b border-[var(--border)] bg-[var(--bg-surface)]">
        <button
          onClick={close}
          aria-label="Đóng mô phỏng"
          className="shrink-0 w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--bg-surface-2)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-black text-[var(--text-primary)] truncate">{sim.titleVi}</h2>
          <p className="text-xs text-[var(--text-tertiary)] truncate">
            {contextLabel ?? `Lớp ${sim.grade} · ${sim.lessonLabel}`}
          </p>
        </div>
        <button
          onClick={() => setShowGuide((v) => !v)}
          aria-pressed={showGuide}
          className={`shrink-0 h-10 px-3 rounded-xl border text-xs font-black flex items-center gap-1.5 cursor-pointer ${
            showGuide
              ? 'bg-[var(--gold-tint)] border-[var(--gold-edge)] text-[var(--gold-fg)]'
              : 'bg-[var(--bg-surface-2)] border-[var(--border)] text-[var(--text-secondary)]'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
          <span className="hidden sm:inline">Gợi ý</span>
        </button>
        <a
          href={phetPageUrl(sim.id)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Mở trên trang PhET"
          className="shrink-0 w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--bg-surface-2)] flex items-center justify-center text-[var(--text-secondary)]"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </header>

      {siblings.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto px-3 py-2 border-b border-[var(--border)] bg-[var(--bg-surface)]">
          {siblings.map((s) => {
            const active = s.id === sim.id;
            return (
              <button
                key={s.id}
                onClick={() => {
                  if (active) return;
                  sound.playClick();
                  const next = new URLSearchParams(searchParams);
                  next.set('sim', s.id);
                  setSearchParams(next, { replace: true });
                  setLoaded(false);
                }}
                aria-pressed={active}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-black border cursor-pointer ${
                  active
                    ? 'bg-[var(--subject-fill)] border-[var(--subject-edge)] text-white'
                    : 'bg-[var(--bg-surface-2)] border-[var(--border)] text-[var(--text-secondary)]'
                }`}
              >
                {s.titleVi}
              </button>
            );
          })}
        </div>
      )}

      {showGuide && (
        <div className="relative px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-surface)] max-h-[38dvh] overflow-y-auto">
          <button
            onClick={() => setShowGuide(false)}
            aria-label="Ẩn gợi ý"
            className="absolute top-2 right-2 w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-tertiary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="text-xs font-black text-[var(--text-primary)] mb-1.5 pr-8">Thử làm</p>
          <ol className="list-decimal pl-5 space-y-1 text-xs text-[var(--text-secondary)] leading-relaxed">
            {sim.tryThis.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="relative flex-1 min-h-0 bg-white">
        {online ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[var(--bg-canvas)] text-[var(--text-secondary)]">
                <Loader2 className="w-7 h-7 animate-spin motion-reduce:animate-none text-[var(--subject-fg)]" />
                <span className="text-xs font-bold">Đang tải mô phỏng…</span>
              </div>
            )}
            <iframe
              key={sim.id}
              src={phetEmbedUrl(sim.id)}
              title={sim.titleVi}
              allowFullScreen
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              className="w-full h-full border-0 block"
            />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center bg-[var(--bg-canvas)]">
            <WifiOff className="w-8 h-8 text-[var(--text-tertiary)]" />
            <p className="text-sm font-black text-[var(--text-primary)]">Bạn đang không có mạng</p>
            <p className="text-xs text-[var(--text-secondary)] max-w-xs">
              Mô phỏng này chưa kịp tải về máy. Khi có mạng, app sẽ tự tải để lần sau dùng được cả
              khi mất mạng. Các bài học và thí nghiệm khác vẫn dùng bình thường.
            </p>
          </div>
        )}
      </div>

      <p className="safe-pb px-3 pt-1.5 text-[11px] text-center text-[var(--text-tertiary)] bg-[var(--bg-surface)] border-t border-[var(--border)]">
        {PHET_ATTRIBUTION}
      </p>
    </div>
  );
};
