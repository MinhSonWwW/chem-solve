import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
import { CurrencyIcon, Button } from '@/design-system';
import { ItemArt, type ItemArtName } from '@/design-system/components/ItemArt';
import { useUserStore } from '@/features/gamification/useUserStore';
import { GAMIFICATION } from '@/config/gamification';
import { sound } from '@/lib/audio';
import { copyVi } from '@/copy/vi';

const copy = copyVi.shop;
const CHEST_COST = 120;
const MAX_SHIELDS = 2;

interface ShopItemProps {
  icon: ItemArtName;
  /** Heart drawn full, so "Đầy tim" reads differently from "1 tim". */
  full?: boolean;
  /** Bumped after each purchase to replay the item's animation. */
  play?: number;
  title: string;
  desc: string;
  price: number;
  gems: number;
  /** Shown instead of the price when the item cannot be bought any more (e.g. hearts full). */
  done?: string;
  /** Live state of the item, e.g. "Đang có 1/2 khiên". */
  status?: string;
  busy?: string;
  onBuy: () => void;
}

/** One row of the price list: icon, name, and a price that is either a button or a savings meter. */
const ShopItem: React.FC<ShopItemProps> = ({ icon, full, play, title, desc, price, gems, done, status, busy, onBuy }) => {
  const short = price - gems;
  return (
    <li className="flex items-center gap-3 py-4 first:pt-0 last:pb-0">
      <div className="w-11 h-11 shrink-0 rounded-2xl bg-[var(--bg-surface-2)] flex items-center justify-center">
        <ItemArt name={icon} size={34} full={full} play={play} active={Boolean(busy)} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-extrabold text-[var(--text-primary)]">{title}</h3>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{desc}</p>
        {status && <p className="mt-0.5 text-xs font-bold text-[var(--ok-fg)]">{status}</p>}
      </div>
      <div className="w-[92px] shrink-0 flex flex-col items-stretch gap-1.5">
        {done ? (
          <span className="flex items-center justify-end gap-1 text-xs font-bold text-[var(--text-tertiary)]">
            <Check className="w-3.5 h-3.5" aria-hidden />
            {done}
          </span>
        ) : (
          <>
            {/* md = 44px tall, the minimum touch target on phones */}
            <Button
              variant="gem"
              size="md"
              className="px-3"
              disabled={short > 0 || Boolean(busy)}
              onClick={onBuy}
              aria-label={copy.buy(title, price)}
            >
              <CurrencyIcon type="gem" size="xs" />
              {busy ?? price}
            </Button>
            {short > 0 && (
              <>
                <div className="h-1 rounded-full bg-[var(--bg-surface-2)] overflow-hidden" aria-hidden>
                  <div className="h-full rounded-full bg-[var(--gem-fill)]" style={{ width: `${(gems / price) * 100}%` }} />
                </div>
                <span className="text-xs font-bold text-center text-[var(--text-tertiary)]">
                  {copy.status.needMoreGems(short)}
                </span>
              </>
            )}
          </>
        )}
      </div>
    </li>
  );
};

const Group: React.FC<{ title: string; note?: string; children: React.ReactNode }> = ({ title, note, children }) => (
  <section className="space-y-2">
    <div className="flex items-baseline justify-between gap-3 px-1">
      <h2 className="text-sm font-black text-[var(--text-primary)]">{title}</h2>
      {note && <span className="text-xs text-[var(--text-tertiary)] text-right">{note}</span>}
    </div>
    <ul className="divide-y divide-[var(--border)] rounded-3xl border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-4">
      {children}
    </ul>
  </section>
);

export const ShopPage: React.FC = () => {
  const {
    gems,
    hearts,
    streakFreeze = 0,
    xpBoostUntil = 0,
    buyHeartWithGems,
    buyFullHeartsWithGems,
    buyStreakFreeze,
    buyXpBoost,
    addGems,
    addXp,
    addHearts,
  } = useUserStore();

  const [toast, setToast] = useState<string | null>(null);
  const [isOpeningChest, setIsOpeningChest] = useState(false);
  const [chestReward, setChestReward] = useState<string | null>(null);
  const [boostLeft, setBoostLeft] = useState(0);
  // Keyed per row (not per art) so buying "1 tim" does not also animate "Đầy tim".
  const [played, setPlayed] = useState<Record<string, number>>({});
  const replay = (row: string) => setPlayed((p) => ({ ...p, [row]: (p[row] ?? 0) + 1 }));

  useEffect(() => {
    const tick = () => setBoostLeft(Math.max(0, Math.floor((xpBoostUntil - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [xpBoostUntil]);

  const notify = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  };

  const buy = (row: string, ok: boolean, message: string, big = false) => {
    if (!ok) return;
    replay(row);
    if (big) sound.playLevelUp();
    else sound.playCorrect();
    notify(message);
  };

  const openChest = () => {
    if (gems < CHEST_COST) return;
    setIsOpeningChest(true);
    setChestReward(null);
    sound.playClick();
    addGems(-CHEST_COST);
    setTimeout(() => {
      sound.playLevelUp();
      const rand = Math.random();
      if (rand < 0.35) {
        const bonus = 150 + Math.floor(Math.random() * 150);
        addGems(bonus);
        setChestReward(copy.chest.gems(bonus));
      } else if (rand < 0.7) {
        addHearts(2);
        setChestReward(copy.chest.hearts);
      } else {
        addXp(60);
        setChestReward(copy.chest.xp);
      }
      setIsOpeningChest(false);
      replay('chest');
    }, 1200);
  };

  const { max } = GAMIFICATION.hearts;
  const prices = GAMIFICATION.gems;
  const heartsFull = hearts >= max;
  const boostTime = `${Math.floor(boostLeft / 60)}:${String(boostLeft % 60).padStart(2, '0')}`;

  return (
    <div className="max-w-2xl mx-auto space-y-7 pb-24 px-2 sm:px-0">
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            // top-20 clears the mobile top bar; x centring lives in the wrapper so motion's transform cannot drop it
            className="fixed top-20 inset-x-0 mx-auto w-fit z-50 px-4 py-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-modal)] text-xs font-bold text-[var(--text-primary)] flex items-center gap-2"
          >
            <Check className="w-4 h-4 text-[var(--ok-fg)]" aria-hidden />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <header className="flex items-end justify-between gap-4 px-1 pt-2">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">{copy.title}</h1>
          <p className="text-sm text-[var(--text-secondary)]">{copy.desc}</p>
        </div>
        <div className="text-right shrink-0">
          <span className="block text-xs text-[var(--text-tertiary)]">{copy.balance}</span>
          <span className="flex items-center gap-1.5 text-xl font-black text-[var(--gem-fg)]">
            <CurrencyIcon type="gem" size="sm" />
            {gems}
          </span>
        </div>
      </header>

      <Group title={copy.groups.hearts} note={copy.status.hearts(hearts, max, GAMIFICATION.hearts.recoveryMinutes)}>
        <ShopItem
          icon="heart"
          play={played.heart}
          title={copy.items.heartSingle.title}
          desc={copy.items.heartSingle.desc}
          price={prices.costPerHeart}
          gems={gems}
          done={heartsFull ? copy.status.fullHearts : undefined}
          onBuy={() => buy('heart', buyHeartWithGems(), copy.toast.heart)}
        />
        <ShopItem
          icon="heart"
          full
          play={played.heartFull}
          title={copy.items.heartFull.title}
          desc={copy.items.heartFull.desc(max, max * prices.costPerHeart - prices.costFullHearts)}
          price={prices.costFullHearts}
          gems={gems}
          done={heartsFull ? copy.status.fullHearts : undefined}
          onBuy={() => buy('heartFull', buyFullHeartsWithGems(), copy.toast.fullHearts, true)}
        />
      </Group>

      <Group title={copy.groups.boosts}>
        <ShopItem
          icon="shield"
          play={played.shield}
          title={copy.items.streakFreeze.title}
          desc={copy.items.streakFreeze.desc}
          price={prices.costStreakFreeze}
          gems={gems}
          status={streakFreeze > 0 ? copy.status.shields(streakFreeze, MAX_SHIELDS) : undefined}
          done={streakFreeze >= MAX_SHIELDS ? copy.status.maxShield : undefined}
          onBuy={() => buy('shield', buyStreakFreeze(), copy.toast.shield)}
        />
        <ShopItem
          icon="potion"
          play={played.potion}
          title={copy.items.xpBoost.title}
          desc={copy.items.xpBoost.desc}
          price={prices.costXpBoost}
          gems={gems}
          status={boostLeft > 0 ? copy.status.activeBoost(boostTime) : undefined}
          onBuy={() => buy('potion', buyXpBoost(), copy.toast.xp, true)}
        />
        <ShopItem
          icon="chest"
          play={played.chest}
          title={copy.items.chest.title}
          desc={copy.items.chest.desc}
          price={CHEST_COST}
          gems={gems}
          status={chestReward ?? undefined}
          busy={isOpeningChest ? copy.status.opening : undefined}
          onBuy={openChest}
        />
      </Group>
    </div>
  );
};
