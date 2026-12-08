/**
 * Motion for segmented switchers (Lớp 6 | 7 | 8 | 9 …).
 * - SegmentIndicator: the selected "pill" slides to the active option instead of jumping.
 * - SlideSwap: content that belongs to the selected option slides in from the side it came from.
 * Transform/opacity only; MotionConfig reducedMotion="user" turns the movement into a plain fade.
 */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: 'spring', stiffness: 170, damping: 26 } as const;

export interface SegmentIndicatorProps {
  /** Changes whenever the selection changes (e.g. the selected grade). */
  activeKey: unknown;
  /** Look of the pill (fill, radius, 3D edge). */
  className?: string;
}

/**
 * Put it as the first child of the switcher (which must be `position: relative`); the active
 * option carries `data-active`. It measures through its own parent, so it works on first mount.
 */
export const SegmentIndicator: React.FC<SegmentIndicatorProps> = ({ activeKey, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  // The first placement is instant; only later selection changes slide.
  const placed = useRef(false);
  useEffect(() => {
    if (box) placed.current = true;
  }, [box]);

  useLayoutEffect(() => {
    const container = ref.current?.parentElement;
    const measure = () => {
      const el = container?.querySelector<HTMLElement>(':scope > [data-active]');
      setBox(el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : null);
    };
    measure();
    // Options change width with the viewport; keep the pill on its option.
    if (!container || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [activeKey]);

  return (
    <motion.span
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute left-0 top-0 ${className}`}
      style={{ width: box?.w ?? 0, height: box?.h ?? 0, visibility: box ? 'visible' : 'hidden' }}
      initial={false}
      animate={box ? { x: box.x, y: box.y } : undefined}
      transition={placed.current ? SPRING : { duration: 0 }}
    />
  );
};

export interface SlideSwapProps {
  /** Ordered key of what is shown (e.g. the grade); a bigger key enters from the right. */
  swapKey: number;
  className?: string;
  children: React.ReactNode;
}

export const SlideSwap: React.FC<SlideSwapProps> = ({ swapKey, className, children }) => {
  const prev = useRef(swapKey);
  const dir = swapKey === prev.current ? 0 : swapKey > prev.current ? 1 : -1;
  useEffect(() => {
    prev.current = swapKey;
  }, [swapKey]);

  return (
    <motion.div
      key={swapKey}
      className={className}
      initial={dir ? { opacity: 0, x: dir * 24 } : false}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};
