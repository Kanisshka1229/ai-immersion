import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Moon,
  RotateCcw,
  Save,
  Sun,
  Trash2,
  UserCircle2,
  AlertCircle,
} from 'lucide-react';

export default function ProfileView({
  profile,
  onSaveProfile,
  darkMode,
  onToggleDarkMode,
  onResetDemo,
  onClearAll,
  onDownloadCsv,
  onDownloadHtml,
}) {
  const [form, setForm] = useState({
    name: profile.name,
    department: profile.department,
    semester: profile.semester,
    rollNumber: profile.rollNumber,
    targetPercentage: String(profile.targetPercentage),
  });
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setForm({
      name: profile.name,
      department: profile.department,
      semester: profile.semester,
      rollNumber: profile.rollNumber,
      targetPercentage: String(profile.targetPercentage),
    });
    setError('');
  }, [profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Student name is required.');
      return;
    }
    if (!form.department.trim()) {
      setError('Department is required.');
      return;
    }
    const target = Number(form.targetPercentage);
    if (Number.isNaN(target) || target < 1 || target > 100) {
      setError('Target percentage must be between 1 and 100.');
      return;
    }

    setError('');
    onSaveProfile({
      name: form.name.trim(),
      department: form.department.trim(),
      semester: form.semester.trim() || 'Semester I',
      rollNumber: form.rollNumber.trim() || 'N/A',
      targetPercentage: Math.round(target),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Student Profile Form */}
      <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0F172A] to-violet-600 text-white flex items-center justify-center">
            <UserCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-[#0F172A] dark:text-white">
              Student Profile &amp; Threshold Settings
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Customize your academic identity and minimum attendance percentage requirement
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Student Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Department / Program
              </label>
              <input
                type="text"
                value={form.department}
                onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Semester
              </label>
              <input
                type="text"
                value={form.semester}
                onChange={(e) => setForm((p) => ({ ...p, semester: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Roll Number / Student ID
              </label>
              <input
                type="text"
                value={form.rollNumber}
                onChange={(e) => setForm((p) => ({ ...p, rollNumber: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>

          <div className="max-w-xs">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Minimum Attendance Requirement (%)
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={form.targetPercentage}
              onChange={(e) => setForm((p) => ({ ...p, targetPercentage: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Default is 75%. Changing this updates all risk predictions and formulas immediately.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-xs font-medium text-rose-700 dark:text-rose-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] dark:bg-violet-600 dark:hover:bg-violet-500 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Profile
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Saved to localStorage
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Appearance, Reports & Data Management */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
            Appearance &amp; Reports
          </h3>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-medium text-[#0F172A] dark:text-white hover:border-violet-400 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              {darkMode ? <Moon className="w-4 h-4 text-violet-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
              {darkMode ? 'Dark Navy Mode Active' : 'Light Mode Active'}
            </span>
            <span className="text-xs font-semibold text-violet-600 dark:text-violet-300">
              Switch
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onDownloadCsv}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-violet-50 hover:bg-violet-100 dark:bg-violet-500/15 dark:hover:bg-violet-500/25 text-violet-700 dark:text-violet-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={onDownloadHtml}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-violet-50 hover:bg-violet-100 dark:bg-violet-500/15 dark:hover:bg-violet-500/25 text-violet-700 dark:text-violet-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              HTML Report
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
            Data Management
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            All attendance records are persisted automatically in your browser&apos;s localStorage.
          </p>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onResetDemo}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-violet-400 text-xs font-semibold text-[#0F172A] dark:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-violet-500" />
              Reset to Sample B.Tech Demo Data
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/15 dark:hover:bg-rose-500/25 text-rose-700 dark:text-rose-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Clear All Subjects (Empty State)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
