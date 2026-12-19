import React, { useState } from 'react';
import {
  Check,
  Edit3,
  PlusCircle,
  Search,
  Trash2,
  X,
  AlertCircle,
} from 'lucide-react';
import RiskBadge from './RiskBadge';
import EmptyState from './EmptyState';
import { RISK_LEVELS } from '../utils/attendanceEngine';

function validateSubjectForm({ name, totalClasses, attendedClasses }, existingSubjects, editingId = null) {
  const trimmedName = name.trim();
  if (!trimmedName) {
    return 'Subject name is required.';
  }
  if (trimmedName.length < 2) {
    return 'Subject name must be at least 2 characters.';
  }

  const duplicate = existingSubjects.find(
    (s) => s.name.trim().toLowerCase() === trimmedName.toLowerCase() && s.id !== editingId
  );
  if (duplicate) {
    return `A subject named "${duplicate.name}" already exists.`;
  }

  const total = Number(totalClasses);
  const attended = Number(attendedClasses);

  if (totalClasses === '' || Number.isNaN(total) || !Number.isInteger(total) || total < 0) {
    return 'Total classes conducted must be a whole number (0 or greater).';
  }
  if (attendedClasses === '' || Number.isNaN(attended) || !Number.isInteger(attended) || attended < 0) {
    return 'Classes attended must be a whole number (0 or greater).';
  }
  if (attended > total) {
    return 'Classes attended cannot exceed total classes conducted.';
  }

  return '';
}

export default function AttendanceManagerView({
  subjects,
  targetPercentage,
  onAddSubject,
  onUpdateSubject,
  onDeleteSubject,
  onQuickLog,
  onResetDemo,
}) {
  const [form, setForm] = useState({
    name: '',
    code: '',
    totalClasses: '',
    attendedClasses: '',
  });
  const [formError, setFormError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Edit modal state
  const [editingSubject, setEditingSubject] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    code: '',
    totalClasses: '',
    attendedClasses: '',
  });
  const [editError, setEditError] = useState('');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const error = validateSubjectForm(form, subjects);
    if (error) {
      setFormError(error);
      return;
    }

    onAddSubject({
      name: form.name.trim(),
      code: form.code.trim().toUpperCase(),
      totalClasses: Number(form.totalClasses),
      attendedClasses: Number(form.attendedClasses),
    });

    setForm({ name: '', code: '', totalClasses: '', attendedClasses: '' });
    setFormError('');
  };

  const openEditModal = (subject) => {
    setEditingSubject(subject);
    setEditForm({
      name: subject.name,
      code: subject.code || '',
      totalClasses: String(subject.totalClasses),
      attendedClasses: String(subject.attendedClasses),
    });
    setEditError('');
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editingSubject) return;
    const error = validateSubjectForm(editForm, subjects, editingSubject.id);
    if (error) {
      setEditError(error);
      return;
    }

    onUpdateSubject(editingSubject.id, {
      name: editForm.name.trim(),
      code: editForm.code.trim().toUpperCase(),
      totalClasses: Number(editForm.totalClasses),
      attendedClasses: Number(editForm.attendedClasses),
    });

    setEditingSubject(null);
    setEditError('');
  };

  const filteredSubjects = subjects.filter((s) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      (s.code && s.code.toLowerCase().includes(q))
    );
  });

  // Live preview of percentage while typing in the Add form
  const previewTotal = Number(form.totalClasses);
  const previewAttended = Number(form.attendedClasses);
  const showPreview =
    form.totalClasses !== '' &&
    form.attendedClasses !== '' &&
    previewTotal > 0 &&
    previewAttended >= 0 &&
    previewAttended <= previewTotal;
  const previewPct = showPreview ? ((previewAttended / previewTotal) * 100).toFixed(1) : null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Add New Subject Card */}
      <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display font-bold text-lg text-[#0F172A] dark:text-white">
              Add New Subject
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Attendance Percentage = (Classes Attended / Total Classes Conducted) × 100
            </p>
          </div>
          {previewPct !== null && (
            <div className="px-3 py-1.5 rounded-xl bg-violet-50 dark:bg-violet-500/15 border border-violet-200 dark:border-violet-500/30 text-xs font-semibold text-violet-700 dark:text-violet-200 tabular-nums">
              Preview: {previewPct}% ({Number(previewPct) >= targetPercentage ? 'Meets Target' : 'Below Target'})
            </div>
          )}
        </div>

        <form onSubmit={handleAddSubmit} noValidate className="grid sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-4">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Subject Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., Deep Learning"
              value={form.name}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, name: e.target.value }));
                if (formError) setFormError('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Course Code
            </label>
            <input
              type="text"
              placeholder="e.g., AI402"
              value={form.code}
              onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Total Conducted <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              step="1"
              placeholder="e.g., 24"
              value={form.totalClasses}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, totalClasses: e.target.value }));
                if (formError) setFormError('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Classes Attended <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              step="1"
              placeholder="e.g., 19"
              value={form.attendedClasses}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, attendedClasses: e.target.value }));
                if (formError) setFormError('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] dark:bg-violet-600 dark:hover:bg-violet-500 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Add Subject
            </button>
          </div>
        </form>

        {formError && (
          <div className="mt-3 flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-xs font-medium text-rose-700 dark:text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}
      </div>

      {/* Subject List / Empty State */}
      {subjects.length === 0 ? (
        <EmptyState onResetDemo={onResetDemo} />
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display font-bold text-lg text-[#0F172A] dark:text-white">
                Tracked Subjects ({subjects.length})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Update records live or edit historical counts anytime
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3 pr-4 font-semibold">Subject</th>
                  <th className="py-3 px-3 font-semibold text-center">Attended / Total</th>
                  <th className="py-3 px-3 font-semibold text-center">Missed</th>
                  <th className="py-3 px-3 font-semibold">Attendance %</th>
                  <th className="py-3 px-3 font-semibold">Risk</th>
                  <th className="py-3 px-3 font-semibold">Quick Log</th>
                  <th className="py-3 pl-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                {filteredSubjects.map((subject) => {
                  const barColor = !subject.hasData
                    ? 'bg-slate-300 dark:bg-slate-700'
                    : subject.riskLevel === RISK_LEVELS.CRITICAL
                    ? 'bg-rose-500'
                    : subject.riskLevel === RISK_LEVELS.WARNING
                    ? 'bg-orange-500'
                    : 'bg-emerald-500';

                  return (
                    <tr key={subject.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors">
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-[#0F172A] dark:text-white">
                          {subject.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {subject.code ? `${subject.code} • ` : ''}
                          {subject.recommendation}
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-center tabular-nums font-medium">
                        {subject.attendedClasses} / {subject.totalClasses}
                      </td>
                      <td className="py-3.5 px-3 text-center tabular-nums text-rose-600 dark:text-rose-400 font-medium">
                        {subject.missedClasses}
                      </td>
                      <td className="py-3.5 px-3 min-w-[130px]">
                        <div className="flex items-center justify-between text-xs font-bold tabular-nums mb-1">
                          <span>{subject.hasData ? `${subject.percentage}%` : '--'}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                            style={{ width: `${Math.min(100, subject.percentage)}%` }}
                          />
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <RiskBadge
                          riskLevel={subject.riskLevel}
                          label={subject.riskLabel}
                          hasData={subject.hasData}
                        />
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onQuickLog(subject.id, true)}
                            title="Log 1 Attended"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            +1
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickLog(subject.id, false)}
                            title="Log 1 Missed"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/15 dark:hover:bg-rose-500/25 text-rose-700 dark:text-rose-300 text-xs font-semibold cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            +1
                          </button>
                        </div>
                      </td>
                      <td className="py-3.5 pl-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditModal(subject)}
                            aria-label={`Edit ${subject.name}`}
                            className="p-2 rounded-lg text-slate-500 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-500/15 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteSubject(subject.id)}
                            aria-label={`Delete ${subject.name}`}
                            className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredSubjects.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-xs text-slate-500">
                      No subjects match &ldquo;{searchQuery}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-[#0F172A] dark:text-white">
                Edit Subject Record
              </h3>
              <button
                type="button"
                onClick={() => setEditingSubject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} noValidate className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Subject Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => {
                    setEditForm((p) => ({ ...p, name: e.target.value }));
                    if (editError) setEditError('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Course Code
                </label>
                <input
                  type="text"
                  value={editForm.code}
                  onChange={(e) => {
                    setEditForm((p) => ({ ...p, code: e.target.value }));
                    if (editError) setEditError('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Total Conducted <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={editForm.totalClasses}
                    onChange={(e) => {
                      setEditForm((p) => ({ ...p, totalClasses: e.target.value }));
                      if (editError) setEditError('');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Classes Attended <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={editForm.attendedClasses}
                    onChange={(e) => {
                      setEditForm((p) => ({ ...p, attendedClasses: e.target.value }));
                      if (editError) setEditError('');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              </div>

              {editError && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-xs font-medium text-rose-700 dark:text-rose-300">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{editError}</span>
                </div>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingSubject(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
