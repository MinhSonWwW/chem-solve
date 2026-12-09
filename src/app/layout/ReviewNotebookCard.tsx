import React, { useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { sound } from '@/lib/audio';
import { copyVi } from '@/copy/vi';
import { useActiveSubject } from '@/content/subjects';
import { dueCardsForSubject, loadStoredLeitnerCards, MAX_LEITNER_CARDS } from '@/engine/review/leitner';

/** "Sổ tay ôn tập": right sidebar on desktop, Learn tab on smaller screens. */
export const ReviewNotebookCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { subject } = useActiveSubject();
  // Re-read on navigation so the count updates after a lesson or a review round.
  const dueCount = useMemo(
    () => dueCardsForSubject(loadStoredLeitnerCards(), subject, Date.now(), MAX_LEITNER_CARDS).length,
    [subject, pathname]
  );

  return (
    <div className={`widget-review-card p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] border-l-4 border-l-[var(--slate-fill)] space-y-2.5 ${className}`}>
      <div className="flex items-center gap-2 text-[var(--slate-fg)] text-xs font-black  ">
        <BookOpen className="w-4 h-4" />
        <span>Sổ tay ôn tập</span>
      </div>
      <p className="text-xs text-[var(--text-secondary)] leading-tight">
        {copyVi.review.widgetText}
      </p>
      <button
        onClick={() => {
          sound.playClick();
          navigate('/play/review/due');
        }}
        className="w-full min-h-11 py-2.5 px-3 rounded-xl bg-[var(--slate-fill)] hover:opacity-95 text-white font-black text-xs flex items-center justify-center gap-2 shadow-[0_4px_0_0_var(--slate-edge)] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
      >
        <span>{copyVi.review.dueCount(dueCount)}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
