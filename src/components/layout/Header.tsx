import { Link } from 'react-router-dom';
import { Volume2, VolumeX, Sparkles, Sun, Moon, Home } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

interface HeaderProps {
  muted: boolean;
  onToggleMute: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function Header({ muted, onToggleMute, darkMode, onToggleDarkMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-100/90 bg-[#FFFDF5]/90 shadow-xs backdrop-blur-md transition-colors dark:border-slate-800/90 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Right (RTL start): App Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-[var(--indigo)] text-white shadow-md shadow-sky-200/80 transition-transform group-hover:scale-105 group-hover:rotate-3 dark:shadow-indigo-950/50 sm:h-11 sm:w-11">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <span className="font-display text-xl font-extrabold tracking-tight text-slate-800 dark:text-white sm:text-2xl">
            {SITE_CONFIG.appTitleAr}
          </span>
        </Link>

        {/* Left (RTL end): Home + Icon-Only Dark Mode & SFX Toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="hidden items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-700 shadow-xs transition-colors hover:border-sky-300 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 sm:inline-flex"
          >
            <Home className="h-4 w-4" />
            <span>الرئيسية</span>
          </Link>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
            title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-indigo-200/90 bg-indigo-50 text-[var(--indigo)] shadow-xs transition-all hover:bg-indigo-100 active:scale-95 cursor-pointer dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-900/50"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'تشغيل المؤثرات الصوتية' : 'كتم المؤثرات الصوتية (مع بقاء النطق)'}
            title={muted ? 'تشغيل المؤثرات الصوتية' : 'كتم المؤثرات الصوتية (مع بقاء النطق)'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-xs transition-all active:scale-95 cursor-pointer ${
              muted
                ? 'border-slate-200 bg-slate-100 text-slate-500 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                : 'border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 dark:border-indigo-700/60 dark:bg-indigo-950/50 dark:text-indigo-200'
            }`}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
