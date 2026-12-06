import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Sparkles, X, Play } from 'lucide-react';
import { HUB_SECTIONS } from '../data/sections';
import { CHARACTERS } from '../data/wardrobe';
import { SITE_CONFIG } from '../config/site';
import { SectionIllustration } from '../components/hub/SectionIllustrations';
import { CharacterAvatar } from '../components/character/CharacterAvatar';
import { playPopSound } from '../utils/audio';
import type { HubSection } from '../types';

interface HomePageProps {
  muted: boolean;
}

export function HomePage({ muted }: HomePageProps) {
  const navigate = useNavigate();
  const [previewSection, setPreviewSection] = useState<HubSection | null>(null);

  const adamPreset = CHARACTERS[0].defaultOutfit;
  const saraPreset = CHARACTERS[1].defaultOutfit;

  const handleCardClick = (section: HubSection) => {
    playPopSound(muted);
    if (section.status === 'active') {
      navigate(section.route);
    } else {
      setPreviewSection(section);
    }
  };

  return (
    <main className="relative overflow-hidden pb-16">
      {/* Decorative Background Glows */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-sky-100/80 via-amber-50/40 to-transparent dark:from-sky-950/40 dark:via-slate-950/30 dark:to-transparent" />
      <div className="pointer-events-none absolute -right-20 top-20 -z-10 h-64 w-64 rounded-full bg-amber-200/30 blur-3xl dark:bg-amber-700/10" />
      <div className="pointer-events-none absolute -left-20 top-32 -z-10 h-72 w-72 rounded-full bg-sky-200/35 blur-3xl dark:bg-sky-700/15" />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        {/* Joyful Hero Banner with Smiling Adam & Sara */}
        <section className="relative mb-10 overflow-hidden rounded-[2rem] border-2 border-sky-200/80 bg-gradient-to-br from-sky-100 via-[#FFFDF5] to-amber-100/80 px-6 py-7 shadow-lg shadow-sky-100/60 dark:border-sky-800/70 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/80 dark:shadow-none sm:px-10 sm:py-9">
          {/* Decorative SVG Clouds */}
          <svg
            className="pointer-events-none absolute right-6 top-4 h-12 w-24 text-white/85 animate-float-cloud dark:text-sky-900/50"
            viewBox="0 0 120 60"
            fill="currentColor"
            aria-hidden="true"
          >
            <ellipse cx="60" cy="40" rx="44" ry="16" />
            <circle cx="42" cy="30" r="18" />
            <circle cx="72" cy="28" r="16" />
          </svg>
          <svg
            className="pointer-events-none absolute left-8 top-5 hidden h-14 w-28 text-white/80 animate-float-cloud dark:text-sky-900/50 sm:block"
            style={{ animationDelay: '1.8s' }}
            viewBox="0 0 120 60"
            fill="currentColor"
            aria-hidden="true"
          >
            <ellipse cx="60" cy="40" rx="44" ry="16" />
            <circle cx="42" cy="30" r="18" />
            <circle cx="72" cy="28" r="16" />
          </svg>

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
            {/* Smiling Boy (Adam) */}
            <div className="animate-float-slow hidden shrink-0 md:block">
              <CharacterAvatar outfit={adamPreset} mood="happy" facing="left" className="h-44 w-36 drop-shadow-md" />
            </div>

            {/* Center Welcome Text */}
            <div className="max-w-xl text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-white/90 px-4 py-1.5 text-xs font-extrabold text-amber-700 shadow-sm dark:border-amber-700/60 dark:bg-slate-800/90 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>أهلاً بكم يا أبطال!</span>
              </div>

              <h1 className="font-display text-3xl font-black tracking-tight text-slate-800 dark:text-white sm:text-5xl">
                {SITE_CONFIG.appTitleAr}
              </h1>
              <p className="mt-3 text-base font-bold text-slate-600 dark:text-slate-300 sm:text-lg">
                {SITE_CONFIG.taglineAr}
              </p>

              {/* Mobile Characters Row */}
              <div className="mt-4 flex items-center justify-center gap-4 md:hidden">
                <CharacterAvatar outfit={adamPreset} mood="happy" facing="left" className="h-28 w-24" />
                <CharacterAvatar outfit={saraPreset} mood="happy" facing="right" className="h-28 w-24" />
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => {
                    playPopSound(muted);
                    navigate('/vocabulary');
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-sky-500 to-[var(--indigo)] px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-sky-200 transition-all hover:brightness-110 active:scale-95 cursor-pointer dark:shadow-indigo-950/50 sm:text-base"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>ابدأ رحلة التعلّم الآن</span>
                </button>
              </div>
            </div>

            {/* Smiling Girl (Sara) */}
            <div className="animate-float-slow hidden shrink-0 md:block" style={{ animationDelay: '0.8s' }}>
              <CharacterAvatar outfit={saraPreset} mood="happy" facing="right" className="h-44 w-36 drop-shadow-md" />
            </div>
          </div>
        </section>

        {/* Section Heading */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-800 dark:text-white sm:text-3xl">
              اختر مغامرتك التعليمية
            </h2>
            <p className="mt-0.5 text-sm font-bold text-slate-500 dark:text-slate-400">
              اضغط على القسم الذي تحبه للبدء
            </p>
          </div>
        </div>

        {/* Scalable Grid of Section Cards */}
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {HUB_SECTIONS.map((section) => {
            const isActive = section.status === 'active';
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleCardClick(section)}
                className={`group relative flex flex-col overflow-hidden rounded-[2rem] border-2 p-6 text-right shadow-sm transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${section.cardBg} ${section.borderColor} hover:-translate-y-1.5 hover:shadow-xl dark:shadow-black/20`}
              >
                {/* Status Pill */}
                <div className="mb-3 flex items-center justify-between gap-2">
                  {isActive ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1 text-xs font-extrabold text-white shadow-sm">
                      <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                      {section.badgeTextAr ?? 'العب الآن'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-white/90 px-3.5 py-1 text-xs font-extrabold text-amber-700 shadow-sm dark:border-amber-700 dark:bg-slate-800 dark:text-amber-300">
                      <Clock className="h-3.5 w-3.5" />
                      <span>قريباً</span>
                    </span>
                  )}
                </div>

                {/* Custom Storybook SVG Illustration */}
                <div className="my-2 flex items-center justify-center rounded-3xl bg-white/70 p-3 transition-transform duration-300 group-hover:scale-[1.03] dark:bg-slate-800/60">
                  <SectionIllustration type={section.illustration} className="h-44 w-full max-w-[290px]" />
                </div>

                {/* Arabic Title & Description */}
                <div className="mt-4 flex-1">
                  <h3 className={`font-display text-2xl font-extrabold ${section.accentText}`}>
                    {section.titleAr}
                  </h3>
                  <p className="mt-2 text-sm font-bold leading-relaxed text-slate-600 dark:text-slate-300">
                    {section.descriptionAr}
                  </p>
                </div>

                {/* Bottom Action Strip */}
                <div className="mt-5 flex items-center justify-between pt-2">
                  {isActive ? (
                    <span
                      className={`inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold text-white shadow-md transition-transform group-hover:-translate-x-1 ${section.accentBg}`}
                    >
                      <span>ابدأ الاستكشاف</span>
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200">
                      <span>نظرة سريعة</span>
                      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </section>
      </div>

      {/* Friendly Coming Soon Preview Modal */}
      {previewSection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
          onClick={() => setPreviewSection(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`معاينة ${previewSection.titleAr}`}
            className="animate-gentle-pop relative w-full max-w-md overflow-hidden rounded-[2rem] border-2 border-amber-200 bg-[#FFFDF5] p-6 text-center shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewSection(null)}
              aria-label="إغلاق النافذة"
              className="absolute left-4 top-4 rounded-full bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-700 cursor-pointer dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>قريباً جداً</span>
            </div>

            <div className="my-2 flex justify-center">
              <SectionIllustration type={previewSection.illustration} className="h-36 w-64" />
            </div>

            <h3 className="font-display text-2xl font-extrabold text-slate-800 dark:text-white">
              {previewSection.titleAr}
            </h3>
            <p className="mt-2 text-sm font-bold text-slate-600 dark:text-slate-300">
              {previewSection.descriptionAr}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  setPreviewSection(null);
                  navigate('/vocabulary');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-500 px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-sky-200 transition-transform hover:bg-sky-600 active:scale-95 cursor-pointer dark:shadow-none"
              >
                <span>جرّب قسم المفردات الآن!</span>
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewSection(null)}
                className="rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-600 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                رجوع للرئيسية
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
