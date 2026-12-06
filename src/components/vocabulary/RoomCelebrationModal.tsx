import { useEffect } from 'react';
import { ArrowLeft, RotateCcw, Sparkles, Star } from 'lucide-react';
import { CharacterAvatar } from '../character/CharacterAvatar';
import type { OutfitConfig } from '../../types';

interface RoomCelebrationModalProps {
  titleAr: string;
  subtitleAr: string;
  badgeTextAr: string;
  nextLabelAr?: string;
  autoAdvanceMs?: number;
  outfit: OutfitConfig;
  onGoNext?: () => void;
  onKeepExploring: () => void;
  onResetRoom: () => void;
}

const CONFETTI_COLORS = ['#38BDF8', '#6366F1', '#FBBF24', '#FB7185', '#34D399', '#FB923C'];

export function RoomCelebrationModal({
  titleAr,
  subtitleAr,
  badgeTextAr,
  nextLabelAr,
  autoAdvanceMs,
  outfit,
  onGoNext,
  onKeepExploring,
  onResetRoom,
}: RoomCelebrationModalProps) {
  useEffect(() => {
    if (!onGoNext || !autoAdvanceMs) return;
    const timer = window.setTimeout(() => {
      onGoNext();
    }, autoAdvanceMs);
    return () => window.clearTimeout(timer);
  }, [onGoNext, autoAdvanceMs]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      onClick={onKeepExploring}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titleAr}
        className="animate-gentle-pop relative w-full max-w-md overflow-hidden rounded-[2rem] border-4 border-sky-300 bg-[#FFFDF5] p-6 text-center shadow-2xl dark:border-indigo-500 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden">
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="absolute top-0 h-3 w-3 rounded-sm"
              style={{
                left: `${(i * 7 + 5) % 95}%`,
                backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                animation: `confettiFall ${1.8 + (i % 4) * 0.35}s linear ${(i % 5) * 0.15}s infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <div className="mx-auto mb-2 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span>{badgeTextAr}</span>
          </div>

          <h2 className="font-display text-3xl font-black text-emerald-600 dark:text-emerald-400">
            {titleAr}
          </h2>

          <div className="my-2 flex justify-center">
            <CharacterAvatar outfit={outfit} mood="happy" className="h-44 w-36" />
          </div>

          <div className="mb-3 flex justify-center gap-1 text-amber-400">
            <Star className="h-7 w-7 fill-amber-400" />
            <Star className="h-8 w-8 -translate-y-1 fill-amber-400" />
            <Star className="h-7 w-7 fill-amber-400" />
          </div>

          <p className="text-sm font-bold text-slate-600 dark:text-slate-300">{subtitleAr}</p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            {onGoNext && nextLabelAr ? (
              <button
                type="button"
                onClick={onGoNext}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-sky-500 to-[var(--indigo)] px-5 py-3 text-sm font-extrabold text-white shadow-md hover:brightness-110 cursor-pointer"
              >
                <span>{nextLabelAr}</span>
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onKeepExploring}
                className="rounded-2xl bg-gradient-to-l from-sky-500 to-[var(--indigo)] px-5 py-3 text-sm font-extrabold text-white shadow-md hover:brightness-110 cursor-pointer"
              >
                متابعة الاستكشاف
              </button>
            )}
            <button
              type="button"
              onClick={onResetRoom}
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-600 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-4 w-4" />
              <span>إعادة اللعب</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
