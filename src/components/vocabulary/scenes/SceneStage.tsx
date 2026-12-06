import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { CharacterAvatar } from '../../character/CharacterAvatar';
import type { OutfitConfig, VocabItem } from '../../../types';

export interface SceneChildHelpers {
  bindObjectProps: (id: string) => {
    role: 'button';
    tabIndex: number;
    'aria-label': string;
    className: string;
    onClick: (e: MouseEvent) => void;
    onKeyDown: (e: KeyboardEvent) => void;
  };
}

interface SceneStageProps {
  titleAr: string;
  items: VocabItem[];
  selectedItem: VocabItem | null;
  discoveredIds: string[];
  outfit: OutfitConfig;
  characterPos: { x: number; y: number; facing: 'left' | 'right' };
  hopKey: number;
  floorMinY: number;
  floorMaxY: number;
  isSupermarket?: boolean;
  cartItems?: VocabItem[];
  onSelectItem: (item: VocabItem) => void;
  onMoveCharacter: (x: number, y: number) => void;
  children: (helpers: SceneChildHelpers) => ReactNode;
}

export function SceneStage({
  titleAr,
  items,
  selectedItem,
  discoveredIds,
  outfit,
  characterPos,
  hopKey,
  floorMinY,
  floorMaxY,
  isSupermarket = false,
  cartItems = [],
  onSelectItem,
  onMoveCharacter,
  children,
}: SceneStageProps) {
  const byId = Object.fromEntries(items.map((item) => [item.id, item]));

  const bindObjectProps = (id: string) => {
    const item = byId[id];
    const isActive = selectedItem?.id === id;
    return {
      role: 'button' as const,
      tabIndex: 0,
      'aria-label': `${item.en} - ${item.ar}`,
      className: `room-object ${isActive ? 'room-object-active' : ''}`,
      onClick: (e: MouseEvent) => {
        e.stopPropagation();
        onSelectItem(item);
      },
      onKeyDown: (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          onSelectItem(item);
        }
      },
    };
  };

  const handleStageClick = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const rawX = ((e.clientX - rect.left) / rect.width) * 1000;
    const rawY = ((e.clientY - rect.top) / rect.height) * 580;

    // Clamp inside walkable floor boundaries so the character never floats on walls/sky
    const clampedX = Math.max(70, Math.min(930, Math.round(rawX)));
    const clampedY = Math.max(floorMinY, Math.min(floorMaxY, Math.round(rawY)));
    onMoveCharacter(clampedX, clampedY);
  };

  return (
    <div className="relative w-full overflow-hidden rounded-[2rem] border-4 border-sky-200/80 bg-[#FEF6E4] shadow-xl shadow-sky-100/60 transition-colors dark:border-slate-700/90 dark:bg-slate-900 dark:shadow-black/40">
      <svg
        viewBox="0 0 1000 580"
        fill="none"
        onClick={handleStageClick}
        className="block h-auto w-full cursor-pointer select-none"
        role="img"
        aria-label={titleAr}
      >
        {children({ bindObjectProps })}

        {/* Discovered Golden Star Badges on Found Objects */}
        {items.map((item) => {
          const isFound = discoveredIds.includes(item.id);
          if (!isFound) return null;
          return (
            <g
              key={`star-${item.id}`}
              transform={`translate(${item.badgeX}, ${item.badgeY})`}
              className="pointer-events-none"
            >
              <circle cx="0" cy="0" r="12" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2.5" />
              <path
                d="M0 -7.5 L2.2 -2.4 L7.6 -1.8 L3.5 1.7 L4.7 7.1 L0 4.2 L-4.7 7.1 L-3.5 1.7 L-7.6 -1.8 L-2.2 -2.4 Z"
                fill="#F59E0B"
              />
            </g>
          );
        })}
      </svg>

      {/* Interactive Character (+ Supermarket Shopping Cart) Layer */}
      <div
        className="pointer-events-none absolute z-10"
        style={{
          left: `${(characterPos.x / 1000) * 100}%`,
          top: `${(characterPos.y / 580) * 100}%`,
          transform: 'translate(-50%, -88%)',
          transition: 'left 0.55s cubic-bezier(0.34, 1.3, 0.64, 1), top 0.55s cubic-bezier(0.34, 1.3, 0.64, 1)',
          width: isSupermarket ? '19%' : '12%',
          minWidth: isSupermarket ? '110px' : '68px',
          maxWidth: isSupermarket ? '205px' : '128px',
        }}
      >
        {/* Speech Bubble showing the English word */}
        {selectedItem && (
          <div
            key={`bubble-${selectedItem.id}-${hopKey}`}
            dir="ltr"
            className="animate-gentle-pop absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl border-2 border-sky-400 bg-white px-3 py-1 text-center shadow-md dark:border-sky-500 dark:bg-slate-900"
          >
            <span className="font-english text-xs font-bold text-sky-700 dark:text-sky-300 sm:text-sm">
              {selectedItem.en}!
            </span>
          </div>
        )}

        <div
          key={hopKey}
          className={`animate-character-hop flex items-end justify-center ${
            characterPos.facing === 'left' ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          <CharacterAvatar
            outfit={outfit}
            facing={characterPos.facing}
            mood={selectedItem ? 'happy' : 'idle'}
            className={isSupermarket ? 'h-auto w-[60%] drop-shadow-md' : 'h-auto w-full drop-shadow-md'}
          />

          {/* Cute SVG Shopping Cart when in Supermarket */}
          {isSupermarket && (
            <svg
              viewBox="0 0 110 105"
              fill="none"
              className="-mx-2 mb-0.5 h-auto w-[48%] drop-shadow-md"
              style={{
                transform: characterPos.facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
              }}
              aria-hidden="true"
            >
              {/* Cart items piled inside */}
              {cartItems.slice(-8).map((ci, idx) => {
                const col = idx % 4;
                const row = Math.floor(idx / 4);
                return (
                  <circle
                    key={`${ci.id}-${idx}`}
                    cx={38 + col * 14}
                    cy={52 - row * 12}
                    r="8.5"
                    fill={ci.cartColor ?? '#F59E0B'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Handle */}
              <path d="M8 22 H22 L32 68 H88 L98 34 H26" stroke="#0284C7" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Basket fill */}
              <path d="M27 36 H96 L87 66 H33 Z" fill="#38BDF8" fillOpacity="0.25" />
              {/* Basket grid */}
              <line x1="30" y1="50" x2="92" y2="50" stroke="#0284C7" strokeWidth="3" />
              <line x1="48" y1="36" x2="50" y2="66" stroke="#0284C7" strokeWidth="3" />
              <line x1="68" y1="36" x2="68" y2="66" stroke="#0284C7" strokeWidth="3" />
              {/* Bottom bar */}
              <path d="M32 68 L36 82 H88" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" />
              {/* Wheels */}
              <circle cx="42" cy="91" r="8" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
              <circle cx="80" cy="91" r="8" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
              {/* Item count badge on cart */}
              {cartItems.length > 0 && (
                <g>
                  <circle cx="92" cy="24" r="14" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
                  <text
                    x="92"
                    y="29"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Cairo, sans-serif"
                    fontWeight="800"
                    fontSize="13"
                  >
                    {cartItems.length}
                  </text>
                </g>
              )}
            </svg>
          )}
        </div>
      </div>

      {/* Helpful Arabic Hint Pill */}
      {!selectedItem && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-300 bg-white/95 px-4 py-1.5 text-center shadow-md dark:border-slate-700 dark:bg-slate-900/95">
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200 sm:text-sm">
            {isSupermarket
              ? 'اضغط على أي منتج لإضافته إلى عربة التسوق، أو اضغط على الأرض للتحرك!'
              : 'اضغط على أي غرض لسماع اسمه، أو اضغط في أي مكان للتحرك!'}
          </span>
        </div>
      )}
    </div>
  );
}
