import { ShoppingCart, Trash2, CheckCircle2, Sparkles } from 'lucide-react';
import type { VocabItem } from '../../types';

interface SupermarketCartBarProps {
  cartItems: VocabItem[];
  onClearCart: () => void;
  onFinishShopping: () => void;
}

export function SupermarketCartBar({
  cartItems,
  onClearCart,
  onFinishShopping,
}: SupermarketCartBarProps) {
  return (
    <section className="mt-5 rounded-[2rem] border-2 border-emerald-200 bg-gradient-to-l from-emerald-50 via-white to-sky-50 p-5 shadow-md dark:border-emerald-800/70 dark:from-emerald-950/40 dark:via-slate-900 dark:to-sky-950/40">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-sm">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-extrabold text-slate-800 dark:text-white">
              سلة التسوق ({cartItems.length})
            </h3>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              اضغط على المنتجات من الأرفف لإضافتها إلى عربتك!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {cartItems.length > 0 && (
            <>
              <button
                type="button"
                onClick={onFinishShopping}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-emerald-600 active:scale-95 cursor-pointer sm:text-sm"
              >
                <Sparkles className="h-4 w-4" />
                <span>أنهيت التسوق!</span>
              </button>
              <button
                type="button"
                onClick={onClearCart}
                aria-label="إفراغ السلة"
                className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-extrabold text-rose-700 transition-all hover:bg-rose-100 active:scale-95 cursor-pointer dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
              >
                <Trash2 className="h-4 w-4" />
                <span className="hidden sm:inline">إفراغ</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Cart Items Chips */}
      {cartItems.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {cartItems.map((item, idx) => (
            <span
              key={`${item.id}-${idx}`}
              className="animate-gentle-pop inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700 shadow-xs dark:border-emerald-800 dark:bg-slate-800 dark:text-slate-200"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span className="font-english text-sky-700 dark:text-sky-300">{item.en}</span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span>{item.ar}</span>
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
