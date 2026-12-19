import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Lightbulb, Sparkles } from 'lucide-react';
import EmptyState from './EmptyState';
import { RISK_LEVELS, computeProgressSeries } from '../utils/attendanceEngine';

const RISK_COLORS = {
  [RISK_LEVELS.SAFE]: '#10B981',
  [RISK_LEVELS.WARNING]: '#F97316',
  [RISK_LEVELS.CRITICAL]: '#EF4444',
};

const TOOLTIP_STYLE = {
  backgroundColor: '#0F172A',
  border: '1px solid rgba(139, 92, 246, 0.35)',
  borderRadius: '12px',
  color: '#F8FAFC',
  fontSize: '12px',
};

export default function AnalyticsView({
  portfolio,
  targetPercentage,
  onNavigate,
  onResetDemo,
}) {
  const { subjects, summary, suggestions } = portfolio;

  if (subjects.length === 0) {
    return (
      <EmptyState
        onAddSubject={() => onNavigate('attendance')}
        onResetDemo={onResetDemo}
      />
    );
  }

  const subjectChartData = subjects.map((s) => ({
    name: s.code || s.name.slice(0, 11),
    fullName: s.name,
    percentage: s.percentage,
    attended: s.attendedClasses,
    missed: s.missedClasses,
    riskLevel: s.riskLevel,
    hasData: s.hasData,
  }));

  const progressData = computeProgressSeries(subjects, targetPercentage);

  const riskPieData = [
    { name: 'Safe (Green)', value: summary.counts.safe, color: '#10B981' },
    { name: 'Warning (Orange)', value: summary.counts.warning, color: '#F97316' },
    { name: 'Critical (Red)', value: summary.counts.critical, color: '#EF4444' },
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Row 1: Subject-wise Attendance Bar + Overall Progress */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm">
          <div className="mb-4">
            <h2 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
              Subject-wise Attendance (%)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Color-coded by Safe, Warning, and Critical vs {targetPercentage}% target
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectChartData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                  formatter={(value, _name, props) => [`${value}%`, props.payload.fullName]}
                  contentStyle={TOOLTIP_STYLE}
                />
                <ReferenceLine y={targetPercentage} stroke="#8B5CF6" strokeDasharray="5 4" strokeWidth={2} />
                <Bar dataKey="percentage" radius={[8, 8, 0, 0]} maxBarSize={42}>
                  {subjectChartData.map((entry, idx) => (
                    <Cell
                      key={`subj-bar-${idx}`}
                      fill={entry.hasData ? RISK_COLORS[entry.riskLevel] : '#94A3B8'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm">
          <div className="mb-4">
            <h2 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
              Overall Attendance Progress
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Semester trend trajectory ending with your live portfolio average ({summary.overallPercentage}%)
            </p>
          </div>
          <div className="h-72 w-full">
            {progressData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No conducted classes yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <YAxis domain={['auto', 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <ReferenceLine y={targetPercentage} stroke="#F97316" strokeDasharray="5 4" strokeWidth={2} />
                  <Area
                    type="monotone"
                    dataKey="attendance"
                    name="Attendance %"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    fill="url(#purpleGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Row 2: Attended vs Missed + Risk Distribution */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm">
          <div className="mb-4">
            <h2 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
              Attended vs. Missed Classes
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Class count breakdown across every tracked course
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectChartData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="attended" name="Attended" stackId="a" fill="#10B981" radius={[0, 0, 4, 4]} />
                <Bar dataKey="missed" name="Missed" stackId="a" fill="#EF4444" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm flex flex-col">
          <div className="mb-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
              Risk Distribution
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Proportion of Safe, Warning, and Critical subjects
            </p>
          </div>
          <div className="flex-1 min-h-[240px]">
            {riskPieData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No conducted classes yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskPieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={86}
                    paddingAngle={4}
                  >
                    {riskPieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Attendance Improvement Suggestions */}
      <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
              Attendance Improvement Suggestions
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Prioritized action plan computed from your current attendance margins
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-3.5">
          {suggestions.map((item) => {
            const pill =
              item.priority === 'high'
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                : item.priority === 'medium'
                ? 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300'
                : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300';

            return (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#141E38] border border-slate-200/80 dark:border-slate-800 flex items-start gap-3"
              >
                <Sparkles className="w-4 h-4 text-violet-500 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#0F172A] dark:text-white">
                      {item.title}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${pill}`}>
                      {item.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
