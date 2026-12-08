import { useState, useEffect } from 'react';

export type SubjectId = 'chem' | 'physics' | 'bio';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  tagline: string;
  icon: string;
  accentColor: string;
  borderColor: string;
  mascotName: string;
  available: boolean;
  topics: string[];
}

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'chem',
    name: 'Hóa học',
    shortName: 'Hóa',
    tagline: 'Phản ứng, nguyên tử, liên kết & tính toán hóa học THCS',
    icon: '🧪',
    accentColor: '#1D64EC',
    borderColor: '#134DB8',
    mascotName: 'Atom',
    available: true,
    topics: ['Chất quanh ta (KHTN 6)', 'Nguyên tử & Bảng tuần hoàn (7)', 'Phản ứng & Tính toán Mol (8)', 'Kim loại, Phi kim & Hữu cơ (9)'],
  },
  {
    id: 'physics',
    name: 'Vật lý',
    shortName: 'Lý',
    tagline: 'Cơ học, Nhiệt học, Điện từ học & Quang học THCS',
    icon: '⚡',
    accentColor: '#6D3FF2',
    borderColor: '#4E23CE',
    mascotName: 'Proton',
    available: true,
    topics: ['Lực & Chuyển động (Cơ học)', 'Nhiệt năng & Sự truyền nhiệt', 'Điện trở, Định luật Ohm & Mạch điện', 'Khúc xạ, Thấu kính & Ánh sáng'],
  },
  {
    id: 'bio',
    name: 'Sinh học',
    shortName: 'Sinh',
    tagline: 'Tế bào, cơ thể sinh vật, cơ thể người, sinh thái, di truyền & tiến hóa THCS',
    icon: '🌿',
    accentColor: '#049F77',
    borderColor: '#037759',
    mascotName: 'Leafy',
    available: true,
    topics: [
      'Tế bào & Đa dạng thế giới sống (6)',
      'Trao đổi chất, Cảm ứng, Sinh trưởng & Sinh sản (7)',
      'Cơ thể người & Sinh thái học (8)',
      'Di truyền, Công nghệ gen & Tiến hóa (9)',
    ],
  },
];

export function getActiveSubject(): SubjectId {
  if (typeof window === 'undefined') return 'chem';
  const sub = (localStorage.getItem('chem_active_subject') as SubjectId) || 'chem';
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-subject', sub);
  }
  return sub;
}

export function setActiveSubject(subjectId: SubjectId): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('chem_active_subject', subjectId);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-subject', subjectId);
    }
    window.dispatchEvent(new CustomEvent('chem_subject_changed', { detail: subjectId }));
  }
}

export function useActiveSubject() {
  const [subject, setSubjectState] = useState<SubjectId>(getActiveSubject);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<SubjectId>).detail;
      if (detail) setSubjectState(detail);
      else setSubjectState(getActiveSubject());
    };
    window.addEventListener('chem_subject_changed', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('chem_subject_changed', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const changeSubject = (sub: SubjectId) => {
    setActiveSubject(sub);
    setSubjectState(sub);
  };

  return { subject, setSubject: changeSubject };
}

export type Grade = 6 | 7 | 8 | 9;

export function getActiveGrade(): Grade {
  if (typeof window === 'undefined') return 8;
  const saved = localStorage.getItem('chem_active_grade');
  const num = saved ? parseInt(saved, 10) : 8;
  return ([6, 7, 8, 9].includes(num) ? num : 8) as Grade;
}

export function setActiveGrade(grade: Grade): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('chem_active_grade', String(grade));
    window.dispatchEvent(new CustomEvent('chem_grade_changed', { detail: grade }));
  }
}

export function useActiveGrade() {
  const [grade, setGradeState] = useState<Grade>(getActiveGrade);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<Grade>).detail;
      if (detail) setGradeState(detail);
      else setGradeState(getActiveGrade());
    };
    window.addEventListener('chem_grade_changed', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('chem_grade_changed', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const changeGrade = (g: Grade) => {
    setActiveGrade(g);
    setGradeState(g);
  };

  return { grade, setGrade: changeGrade };
}

export function parseLessonSubjectAndGrade(lessonId?: string): { subject: SubjectId; grade: Grade } {
  if (!lessonId) {
    return { subject: getActiveSubject(), grade: getActiveGrade() };
  }
  const isPhysics = lessonId.startsWith('phy-');
  const isBio = lessonId.startsWith('bio-');
  const subject: SubjectId = isBio ? 'bio' : isPhysics ? 'physics' : 'chem';

  const gradeMatch = lessonId.match(/g(\d)/);
  const gradeNum = gradeMatch ? parseInt(gradeMatch[1], 10) : 8;
  const grade: Grade = ([6, 7, 8, 9].includes(gradeNum) ? gradeNum : 8) as Grade;

  return { subject, grade };
}


