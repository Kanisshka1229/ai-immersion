import React from 'react';
import { BookOpenCheck, PlusCircle, RotateCcw } from 'lucide-react';

export default function EmptyState({ onAddSubject, onResetDemo }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#0F172A]/80 p-10 sm:p-14 text-center max-w-2xl mx-auto my-8 animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center mx-auto mb-5">
        <BookOpenCheck className="w-8 h-8" />
      </div>
      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
        No Subjects Tracked Yet
      </h3>
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-md mx-auto">
        Add your first college subject to unlock live attendance percentages, mathematical recovery forecasts, and AI-assisted risk alerts.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
        {onAddSubject && (
          <button
            type="button"
            onClick={onAddSubject}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] dark:bg-violet-600 dark:hover:bg-violet-500 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            Add Your First Subject
          </button>
        )}
        {onResetDemo && (
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-violet-400 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Load Demo Data
          </button>
        )}
      </div>
    </div>
  );
}
