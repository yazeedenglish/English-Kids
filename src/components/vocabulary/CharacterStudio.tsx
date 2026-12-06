import { useState } from 'react';
import { ArrowLeft, Shuffle, Sparkles, User, Crown, Glasses, Ribbon, HardHat, Ban } from 'lucide-react';
import {
  ACCESSORIES,
  BOTTOM_COLORS,
  BOTTOM_STYLES,
  CHARACTERS,
  TOP_COLORS,
  TOP_STYLES,
  getRandomOutfit,
} from '../../data/wardrobe';
import { CharacterAvatar } from '../character/CharacterAvatar';
import { playDiscoverSound, playPopSound } from '../../utils/audio';
import type { AccessoryStyle, CharacterId, OutfitConfig } from '../../types';

interface CharacterStudioProps {
  outfit: OutfitConfig;
  onChangeOutfit: (next: OutfitConfig) => void;
  onStartExploring: () => void;
  muted: boolean;
}

type WardrobeTab = 'top' | 'bottom' | 'accessory';

function AccessoryIcon({ id }: { id: AccessoryStyle }) {
  switch (id) {
    case 'none':
      return <Ban className="h-4 w-4 text-slate-400" />;
    case 'cap':
      return <HardHat className="h-4 w-4 text-red-500" />;
    case 'crown':
      return <Crown className="h-4 w-4 text-amber-500" />;
    case 'bow':
      return <Ribbon className="h-4 w-4 text-pink-500" />;
    case 'glasses':
      return <Glasses className="h-4 w-4 text-sky-500" />;
  }
}

export function CharacterStudio({
  outfit,
  onChangeOutfit,
  onStartExploring,
  muted,
}: CharacterStudioProps) {
  const [activeTab, setActiveTab] = useState<WardrobeTab>('top');
  const [hopKey, setHopKey] = useState(0);

  const triggerBounce = () => setHopKey((k) => k + 1);

  const handleSelectCharacter = (id: CharacterId) => {
    playPopSound(muted);
    const preset = CHARACTERS.find((c) => c.id === id);
    if (preset) {
      onChangeOutfit({ ...preset.defaultOutfit });
      triggerBounce();
    }
  };

  const handleRandomize = () => {
    playDiscoverSound(muted);
    onChangeOutfit(getRandomOutfit(outfit.character));
    triggerBounce();
  };

  const activeChar = CHARACTERS.find((c) => c.id === outfit.character) ?? CHARACTERS[0];

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Header Title */}
      <div className="mb-6 text-center">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>الخطوة الأولى • جهّز شخصيتك</span>
        </div>
        <h1 className="font-display text-3xl font-black text-slate-800 dark:text-white sm:text-4xl">
          اختر آدم أو سارة وغيّر الملابس!
        </h1>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Live Animated Character Stage */}
        <div className="relative flex flex-col items-center justify-between overflow-hidden rounded-[2rem] border-2 border-sky-200 bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-100/70 p-6 shadow-lg dark:border-sky-800/70 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/70 lg:col-span-5">
          <div className="pointer-events-none absolute left-5 top-5 h-14 w-14 rounded-full bg-amber-300/80 blur-[1px] dark:bg-amber-400/20" />

          <div className="relative z-10 flex items-center gap-2 rounded-full border border-white bg-white/90 px-5 py-1.5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <span className="font-display text-xl font-extrabold text-sky-700 dark:text-sky-300">
              {activeChar.nameAr}
            </span>
          </div>

          <div key={hopKey} className="animate-character-hop relative z-10 my-4">
            <CharacterAvatar outfit={outfit} mood="happy" className="h-60 w-48 sm:h-64 sm:w-52" />
          </div>

          <button
            type="button"
            onClick={handleRandomize}
            className="relative z-10 inline-flex items-center gap-2 rounded-2xl border-2 border-amber-300 bg-white px-5 py-2.5 text-sm font-extrabold text-amber-700 shadow-sm transition-transform hover:bg-amber-50 active:scale-95 cursor-pointer dark:border-amber-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
          >
            <Shuffle className="h-4 w-4" />
            <span>ملابس عشوائية</span>
          </button>
        </div>

        {/* Character & Wardrobe Controls */}
        <div className="flex flex-col justify-between rounded-[2rem] border-2 border-amber-200/80 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div>
            {/* Adam / Sara Switcher */}
            <div className="mb-6">
              <p className="mb-2.5 text-sm font-extrabold text-slate-500 dark:text-slate-400">
                ١. اختر الشخصية
              </p>
              <div className="grid grid-cols-2 gap-3">
                {CHARACTERS.map((char) => {
                  const selected = outfit.character === char.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => handleSelectCharacter(char.id)}
                      className={`flex items-center justify-center gap-3 rounded-2xl border-2 px-4 py-3.5 transition-all cursor-pointer active:scale-98 ${
                        selected
                          ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-md shadow-sky-100 dark:bg-sky-950/60 dark:text-sky-200 dark:shadow-none'
                          : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-sky-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                      }`}
                    >
                      <User className={`h-5 w-5 ${char.id === 'adam' ? 'text-sky-500' : 'text-pink-500'}`} />
                      <span className="font-display text-lg font-extrabold">{char.nameAr}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wardrobe Category Tabs */}
            <div className="mb-5">
              <p className="mb-2.5 text-sm font-extrabold text-slate-500 dark:text-slate-400">
                ٢. غيّر الملابس والإكسسوارات
              </p>
              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800">
                {(
                  [
                    { id: 'top', ar: 'القمصان' },
                    { id: 'bottom', ar: 'البنطال' },
                    { id: 'accessory', ar: 'إكسسوارات' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      playPopSound(muted);
                      setActiveTab(tab.id);
                    }}
                    className={`rounded-xl px-3 py-2.5 text-center text-sm transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-white font-extrabold text-sky-700 shadow-sm dark:bg-slate-900 dark:text-sky-300'
                        : 'font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.ar}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'top' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {TOP_STYLES.map((style) => {
                    const selected = outfit.topStyle === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => {
                          playPopSound(muted);
                          onChangeOutfit({ ...outfit, topStyle: style.id });
                          triggerBounce();
                        }}
                        className={`rounded-2xl border-2 px-3 py-2.5 text-center text-sm font-extrabold transition-all cursor-pointer ${
                          selected
                            ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-sm dark:bg-sky-950/60 dark:text-sky-200'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {style.labelAr}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <p className="mb-2 text-xs font-extrabold text-slate-400">لون القميص</p>
                  <div className="flex flex-wrap gap-3">
                    {TOP_COLORS.map((c) => {
                      const selected = outfit.topColor === c.hex;
                      return (
                        <button
                          key={c.hex}
                          type="button"
                          title={c.nameAr}
                          aria-label={c.nameAr}
                          onClick={() => {
                            playPopSound(muted);
                            onChangeOutfit({ ...outfit, topColor: c.hex });
                          }}
                          className={`h-10 w-10 rounded-full border-4 transition-transform cursor-pointer hover:scale-110 ${
                            selected ? 'scale-110 border-slate-800 shadow-md dark:border-white' : 'border-white shadow dark:border-slate-700'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bottom' && (
              <div className="space-y-5">
                <div className={`grid gap-2.5 ${outfit.character === 'adam' ? 'grid-cols-2' : 'grid-cols-3'}`}>
                  {BOTTOM_STYLES.filter((style) => !(outfit.character === 'adam' && style.id === 'skirt')).map((style) => {
                    const selected = outfit.bottomStyle === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => {
                          playPopSound(muted);
                          onChangeOutfit({ ...outfit, bottomStyle: style.id });
                          triggerBounce();
                        }}
                        className={`rounded-2xl border-2 px-3 py-2.5 text-center text-sm font-extrabold transition-all cursor-pointer ${
                          selected
                            ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-sm dark:bg-sky-950/60 dark:text-sky-200'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {style.labelAr}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <p className="mb-2 text-xs font-extrabold text-slate-400">لون البنطال</p>
                  <div className="flex flex-wrap gap-3">
                    {BOTTOM_COLORS.map((c) => {
                      const selected = outfit.bottomColor === c.hex;
                      return (
                        <button
                          key={c.hex}
                          type="button"
                          title={c.nameAr}
                          aria-label={c.nameAr}
                          onClick={() => {
                            playPopSound(muted);
                            onChangeOutfit({ ...outfit, bottomColor: c.hex });
                          }}
                          className={`h-10 w-10 rounded-full border-4 transition-transform cursor-pointer hover:scale-110 ${
                            selected ? 'scale-110 border-slate-800 shadow-md dark:border-white' : 'border-white shadow dark:border-slate-700'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'accessory' && (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {ACCESSORIES.filter((acc) => !(outfit.character === 'adam' && acc.id === 'bow')).map((acc) => {
                  const selected = outfit.accessory === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => {
                        playPopSound(muted);
                        onChangeOutfit({ ...outfit, accessory: acc.id });
                        triggerBounce();
                      }}
                      className={`flex items-center justify-center gap-2.5 rounded-2xl border-2 px-3.5 py-3 text-sm font-extrabold transition-all cursor-pointer ${
                        selected
                          ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-sm dark:bg-sky-950/60 dark:text-sky-200'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      <AccessoryIcon id={acc.id} />
                      <span>{acc.labelAr}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Primary CTA */}
          <div className="mt-8 border-t border-slate-100 pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                playDiscoverSound(muted);
                onStartExploring();
              }}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-sky-500 to-cyan-500 px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-sky-200 transition-all hover:from-sky-600 hover:to-cyan-600 active:scale-[0.98] cursor-pointer dark:shadow-none sm:text-lg"
            >
              <span>ابدأ الاستكشاف الآن!</span>
              <ArrowLeft className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
