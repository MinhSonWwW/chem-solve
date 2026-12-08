/**
 * Unit & Integration tests for ShopPage (Milestone 5).
 * Tests:
 *  1. Renders all shop items with hand-drawn SVG icons and human-crafted copy.
 *  2. Contains ZERO unicode emojis in buttons, badges, and headers.
 *  3. Verifies tactile push button states (available vs disabled).
 *  4. Correctly integrates with useUserStore.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ShopPage } from './ShopPage';
import { useUserStore } from '@/features/gamification/useUserStore';
import { copyVi } from '@/copy/vi';
import { GAMIFICATION } from '@/config/gamification';

// Mock audio
vi.mock('@/lib/audio', () => ({
  sound: {
    playClick: vi.fn(),
    playCorrect: vi.fn(),
    playWrong: vi.fn(),
    playLevelUp: vi.fn(),
  },
}));

// Mock indexedDB / progressRepo
vi.mock('@/engine/progress/progressRepo', () => ({
  loadUserProgress: vi.fn().mockResolvedValue({
    xp: 0,
    gems: 500,
    hearts: 3,
    streakFreeze: 0,
    xpBoostUntil: 0,
    dailyGoal: 20,
    achievements: {},
    completedNodes: {},
  }),
  saveUserProgress: vi.fn().mockResolvedValue(undefined),
}));

describe('ShopPage (Milestone 5: Tactile & Human Copy)', () => {
  beforeEach(() => {
    // Reset store state
    useUserStore.setState({
      gems: 500,
      hearts: 3,
      streakFreeze: 0,
      xpBoostUntil: 0,
    });
  });

  it('renders the title, gem balance and hearts status', () => {
    render(<ShopPage />);
    expect(screen.getByText(copyVi.shop.title)).toBeDefined();
    expect(screen.getByText('500')).toBeDefined();
    expect(screen.getByText(copyVi.shop.status.hearts(3, GAMIFICATION.hearts.max, GAMIFICATION.hearts.recoveryMinutes))).toBeDefined();
  });

  it('renders all shop items', () => {
    render(<ShopPage />);
    const { heartSingle, heartFull, streakFreeze, xpBoost, chest } = copyVi.shop.items;
    for (const item of [heartSingle, heartFull, streakFreeze, xpBoost, chest]) {
      expect(screen.getByText(item.title)).toBeDefined();
    }
  });

  it('does NOT contain any unicode emojis in headers or buttons', () => {
    const { container } = render(<ShopPage />);
    const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
    container.querySelectorAll('button, h1, h2, h3').forEach((el) => {
      expect(el.textContent).not.toMatch(emojiRegex);
    });
  });

  it('buys a single heart at the configured price', () => {
    render(<ShopPage />);
    const price = GAMIFICATION.gems.costPerHeart;
    fireEvent.click(screen.getByRole('button', { name: copyVi.shop.buy(copyVi.shop.items.heartSingle.title, price) }));
    const state = useUserStore.getState();
    expect(state.hearts).toBe(4);
    expect(state.gems).toBe(500 - price);
  });

  it('disables a too-expensive item and says how many gems are missing', () => {
    useUserStore.setState({ gems: 50, hearts: 2 });
    render(<ShopPage />);
    const price = GAMIFICATION.gems.costPerHeart;
    const button = screen.getByRole('button', { name: copyVi.shop.buy(copyVi.shop.items.heartSingle.title, price) });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getAllByText(copyVi.shop.status.needMoreGems(price - 50)).length).toBeGreaterThan(0);
  });

  it('shows "full" instead of a price when hearts are full', () => {
    useUserStore.setState({ hearts: 10, gems: 1000 });
    render(<ShopPage />);
    expect(screen.getAllByText(copyVi.shop.status.fullHearts)).toHaveLength(2);
  });

  it('opens the mystery chest for 120 gems', () => {
    render(<ShopPage />);
    fireEvent.click(screen.getByRole('button', { name: copyVi.shop.buy(copyVi.shop.items.chest.title, 120) }));
    expect(useUserStore.getState().gems).toBe(380);
  });
});
