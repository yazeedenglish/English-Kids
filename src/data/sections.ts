import type { HubSection } from '../types';

/**
 * سجل الأقسام القابل للتوسع مستقبلاً.
 * لإضافة قسم جديد (القسم 5 أو 6)، أضف عنصراً جديداً هنا فقط.
 */
export const HUB_SECTIONS: HubSection[] = [
  {
    id: 'vocabulary',
    titleAr: 'المفردات والكلمات',
    descriptionAr: 'اختر شخصية آدم أو سارة، غيّر ملابسها، واستكشف 8 أماكن ممتعة لتسمع وتتعلم أكثر من 100 كلمة!',
    route: '/vocabulary',
    status: 'active',
    illustration: 'vocabulary',
    cardBg: 'bg-gradient-to-br from-sky-50 via-cyan-50 to-sky-100/90 dark:from-sky-950/60 dark:via-slate-900 dark:to-cyan-950/60',
    borderColor: 'border-sky-200 hover:border-sky-400 dark:border-sky-800/80 dark:hover:border-sky-500',
    accentBg: 'bg-sky-500 hover:bg-sky-600',
    accentText: 'text-sky-700 dark:text-sky-300',
    badgeTextAr: 'العب الآن',
  },
  {
    id: 'short-stories',
    titleAr: 'القصص القصيرة',
    descriptionAr: 'قصص مصوّرة ومشوّقة للأطفال مع قراءة صوتية ممتعة وممتلئة بالمغامرات.',
    route: '/stories',
    status: 'coming-soon',
    illustration: 'short-stories',
    cardBg: 'bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100/80 dark:from-amber-950/45 dark:via-slate-900 dark:to-orange-950/45',
    borderColor: 'border-amber-200 hover:border-amber-400 dark:border-amber-800/70 dark:hover:border-amber-500',
    accentBg: 'bg-amber-500',
    accentText: 'text-amber-700 dark:text-amber-300',
  },
  {
    id: 'writing-coloring',
    titleAr: 'الكتابة والتلوين',
    descriptionAr: 'تعلّم كتابة الحروف الإنجليزية ولوّن الرسومات اللطيفة بألوان زاهية.',
    route: '/writing',
    status: 'coming-soon',
    illustration: 'writing-coloring',
    cardBg: 'bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100/80 dark:from-rose-950/45 dark:via-slate-900 dark:to-pink-950/45',
    borderColor: 'border-rose-200 hover:border-rose-400 dark:border-rose-800/70 dark:hover:border-rose-500',
    accentBg: 'bg-rose-500',
    accentText: 'text-rose-700 dark:text-rose-300',
  },
  {
    id: 'games-quizzes',
    titleAr: 'الألعاب والاختبارات',
    descriptionAr: 'تحديات مطابقة ممتعة واختبارات صوتية لجمع النجوم والجوائز!',
    route: '/games',
    status: 'coming-soon',
    illustration: 'games-quizzes',
    cardBg: 'bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100/80 dark:from-emerald-950/45 dark:via-slate-900 dark:to-teal-950/45',
    borderColor: 'border-emerald-200 hover:border-emerald-400 dark:border-emerald-800/70 dark:hover:border-emerald-500',
    accentBg: 'bg-emerald-500',
    accentText: 'text-emerald-700 dark:text-emerald-300',
  },
];
