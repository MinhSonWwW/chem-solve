import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, FlaskConical, ShoppingBag, BarChart3, User, Zap, Dna, TestTubes } from 'lucide-react';
import { sound } from '@/lib/audio';
import { useActiveSubject, useActiveGrade } from '@/content/subjects';

/** The glass lens slides between tabs on a soft spring; skipped under reduced motion (MotionConfig). */
const LENS_SPRING = { type: 'spring', stiffness: 170, damping: 26 } as const;

const isActiveItem = (item: { to: string; isLearn?: boolean }, pathname: string) =>
  item.isLearn ? pathname.startsWith('/learn') : pathname === item.to || pathname.startsWith(`${item.to}/`);

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const { subject: activeSubject } = useActiveSubject();
  const { grade: activeGrade } = useActiveGrade();

  const navItems = [
    { to: `/learn/${activeGrade}`, label: 'Học', icon: BookOpen, isLearn: true },
    { to: '/practice', label: 'Luyện tập', icon: activeSubject === 'physics' ? Zap : activeSubject === 'bio' ? Dna : FlaskConical },
    { to: '/lab', label: 'Lab', icon: TestTubes },
    { to: '/shop', label: 'Shop', icon: ShoppingBag },
    { to: '/progress', label: 'Tiến độ', icon: BarChart3 },
    { to: '/profile', label: 'Hồ sơ', icon: User },
  ];

  // The tapped tab lights up at once; the route itself commits a moment later (lazy pages).
  const [tapped, setTapped] = useState<number | null>(null);
  useEffect(() => setTapped(null), [location.pathname]);
  const activeIndex = tapped ?? navItems.findIndex((item) => isActiveItem(item, location.pathname));

  return (
    // Floating capsule (iOS-style): the wrapper ignores taps so the page stays usable around it.
    <nav className="fixed bottom-0 inset-x-0 z-30 px-3 safe-pb pointer-events-none lg:hidden">
      <div className="glass-bar relative pointer-events-auto max-w-md mx-auto flex items-stretch p-1.5 rounded-[28px]">
        {/* One lens for the whole bar: tabs are equal width, so sliding it by whole lens widths
            (x in %) lands exactly on the active tab with no layout measuring. */}
        {activeIndex >= 0 && (
          <motion.span
            aria-hidden
            className="absolute top-1.5 bottom-1.5 left-1.5 rounded-[22px] bg-[var(--glass-lens)]"
            style={{ width: `calc((100% - 12px) / ${navItems.length})` }}
            initial={false}
            animate={{ x: `${activeIndex * 100}%` }}
            transition={LENS_SPRING}
          />
        )}
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isItemActive = index === activeIndex;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => {
                sound.playClick();
                setTapped(index);
              }}
              className={`relative flex-1 min-w-0 min-h-12 flex flex-col items-center justify-center gap-0.5 rounded-[22px] transition-colors duration-200 cursor-pointer ${
                isItemActive
                  ? 'text-[var(--subject-fg)] font-black'
                  : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)] font-bold'
              }`}
            >
              <motion.span
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center gap-0.5"
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-semibold tracking-tight">{item.label}</span>
              </motion.span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
