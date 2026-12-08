import React, { Suspense, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { Outlet, useLocation, useOutlet } from 'react-router-dom';
import { TopHeader } from './TopHeader';
import { BottomNav } from './BottomNav';
import { DesktopSidebar } from './DesktopSidebar';
import { DesktopRightSidebar } from './DesktopRightSidebar';
import { useActiveSubject } from '@/content/subjects';
import { scrollToTopNow } from '@/lib/smoothScroll';

export const PageLoadingFallback: React.FC = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] py-16 text-center select-none ">
    <div className="w-16 h-16 rounded-2xl bg-[var(--bg-surface-2)] border border-[var(--border)] flex items-center justify-center mb-3">
      <Loader2 className="w-7 h-7 text-[var(--subject-fg)] animate-spin motion-reduce:animate-none" />
    </div>
    <div className="text-sm font-black text-[var(--text-primary)]">Đang tải bài học…</div>
  </div>
);

const EASE = [0.22, 1, 0.36, 1] as const;

export const AppLayout: React.FC = () => {
  const location = useLocation();
  const outlet = useOutlet();
  // Only a change of top-level tab (/learn, /practice, /shop...) plays the page transition.
  const section = location.pathname.split('/')[1] || 'home';
  const { subject: activeSubject } = useActiveSubject();
  const isExerciseMode = location.pathname.startsWith('/play');
  const isLabMode = location.pathname.startsWith('/lab');

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-subject', activeSubject);
    }
  }, [activeSubject]);

  // Distraction-free exercise mode
  if (isExerciseMode) {
    return (
      <div
        data-subject={activeSubject}
        className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col justify-between"
      >
        <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-4">
          <Suspense fallback={<PageLoadingFallback />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    );
  }

  // Standard 3-column Duolingo layout for desktop + responsive mobile layout
  return (
    <div
      data-subject={activeSubject}
      className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col"
    >
      {/* Mobile Top Header */}
      <TopHeader />

      {/* Main Container */}
      <div className="flex-1 w-full max-w-[1360px] mx-auto flex justify-center">
        {/* Left Column: Fixed Desktop Navigation Sidebar */}
        <DesktopSidebar />

        {/* Middle Column: Learning Path / Active Page Content */}
        <main
          className={`flex-1 w-full px-4 pt-4 pb-24 lg:pb-12 lg:px-6 ${
            isLabMode ? 'max-w-5xl' : 'max-w-[640px]'
          }`}
        >
          {/* Tab switch: old page fades out fast, new one settles in (Apple Music-style).
              Scroll resets while nothing is visible, so the new tab always opens at its top. */}
          <AnimatePresence mode="wait" initial={false} onExitComplete={scrollToTopNow}>
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: EASE } }}
              exit={{ opacity: 0, transition: { duration: 0.12, ease: EASE } }}
            >
              <Suspense fallback={<PageLoadingFallback />}>{outlet}</Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Right Column: Motivation Widgets (Quests, League, Streak) */}
        {!isLabMode && <DesktopRightSidebar />}
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav />
    </div>
  );
};
