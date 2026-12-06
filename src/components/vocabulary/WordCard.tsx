import { Volume2, Snail } from 'lucide-react';
import { speakText } from '../../utils/audio';
import type { VocabItem } from '../../types';

interface WordCardProps {
  item: VocabItem | null;
}

export function WordCard({ item }: WordCardProps) {
  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-sky-200 bg-white/80 p-6 text-center dark:border-slate-700 dark:bg-slate-900/70">
        <p className="font-display text-lg font-extrabold text-sky-700 dark:text-sky-300">
          اضغط على أي غرض في المكان لسماع نطقه بالإنجليزية ومعرفة معناه!
        </p>
      </div>
    );
  }

  return (
    <div
      key={item.id}
      className="animate-gentle-pop rounded-[2rem] border-2 border-sky-200 bg-white p-5 shadow-lg shadow-sky-100/60 dark:border-indigo-800/70 dark:bg-slate-900 dark:shadow-none sm:p-6"
    >
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        {/* English Word + Arabic Translation ONLY */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start">
          <h2
            dir="ltr"
            className="font-english text-4xl font-bold tracking-wide text-slate-800 dark:text-white sm:text-5xl"
          >
            {item.en}
          </h2>
          <span className="h-7 w-0.5 rounded-full bg-sky-300 dark:bg-indigo-700" aria-hidden="true" />
          <span className="font-display text-3xl font-extrabold text-[var(--indigo)] dark:text-sky-300 sm:text-4xl">
            {item.ar}
          </span>
        </div>

        {/* Audio Action Buttons (English Listen & Slow only) */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => speakText(item.en, { rate: 0.88 })}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-sky-500 to-[var(--indigo)] px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-sky-200 transition-all hover:brightness-110 active:scale-95 cursor-pointer dark:shadow-none"
          >
            <Volume2 className="h-4 w-4" />
            <span>استمع</span>
          </button>

          <button
            type="button"
            onClick={() => speakText(item.en, { rate: 0.56 })}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-amber-200 bg-amber-50 px-4 py-3 text-sm font-extrabold text-amber-800 transition-all hover:bg-amber-100 active:scale-95 cursor-pointer dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-300"
          >
            <Snail className="h-4 w-4" />
            <span>بطيء</span>
          </button>
        </div>
      </div>
    </div>
  );
}
