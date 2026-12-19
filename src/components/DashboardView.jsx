import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CalendarX,
  Check,
  GraduationCap,
  Layers,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import RiskBadge from './RiskBadge';
import EmptyState from './EmptyState';
import { RISK_LEVELS } from '../utils/attendanceEngine';

const RISK_HEX = {
  [RISK_LEVELS.SAFE]: '#10B981',
  [RISK_LEVELS.WARNING]: '#F97316',
  [RISK_LEVELS.CRITICAL]: '#EF4444',
};

function CircularGauge({ percentage, target, riskLevel, hasData }) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, percentage));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const strokeColor = !hasData
    ? '#94A3B8'
    : riskLevel === RISK_LEVELS.CRITICAL
    ? '#EF4444'
    : riskLevel === RISK_LEVELS.WARNING
    ? '#F97316'
    : '#10B981';

  return (
    <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
      <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          className="text-slate-200 dark:text-slate-800"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-xl font-extrabold text-[#0F172A] dark:text-white tabular-nums">
          {hasData ? `${percentage}%` : '--'}
        </span>
        <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
          Target {target}%
        </span>
      </div>
    </div>
  );
}

export default function DashboardView({
  profile,
  portfolio,
  targetPercentage,
  onQuickLog,
  onNavigate,
  onResetDemo,
}) {
  const { summary, subjects, alerts } = portfolio;
  const hasSubjects = subjects.length > 0;

  const barData = subjects.map((s) => ({
    name: s.code || s.name.slice(0, 10),
    fullName: s.name,
    percentage: s.percentage,
    riskLevel: s.riskLevel,
    hasData: s.hasData,
  }));

  const pieData = [
    { name: 'Safe', value: summary.counts.safe, color: '#10B981' },
    { name: 'Warning', value: summary.counts.warning, color: '#F97316' },
    { name: 'Critical', value: summary.counts.critical, color: '#EF4444' },
  ].filter((d) => d.value > 0);

  if (!hasSubjects) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="rounded-3xl bg-gradient-to-r from-[#0B132B] via-[#131C3A] to-[#2E1065] text-white p-6 sm:p-8 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-violet-300 uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                {profile.department}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                Welcome, {profile.name}
              </h2>
            </div>
            <RiskBadge riskLevel={RISK_LEVELS.SAFE} label="No Subjects" hasData={false} size="lg" />
          </div>
        </div>
        <EmptyState
          onAddSubject={() => onNavigate('attendance')}
          onResetDemo={onResetDemo}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Student Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#090F24] via-[#111A38] to-[#2B1B54] text-white p-6 sm:p-7 shadow-lg border border-violet-500/20">
        <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-xs font-semibold text-violet-200">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{profile.department}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              {profile.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {profile.semester} • Roll No: <span className="font-mono text-violet-200">{profile.rollNumber}</span> • Minimum Required:{' '}
              <span className="font-semibold text-white">{targetPercentage}%</span>
            </p>
          </div>

          <div className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
            <CircularGauge
              percentage={summary.overallPercentage}
              target={targetPercentage}
              riskLevel={summary.overallRiskLevel}
              hasData={summary.totalConducted > 0}
            />
            <div className="space-y-1.5">
              <div className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                Overall Status
              </div>
              <RiskBadge
                riskLevel={summary.overallRiskLevel}
                label={summary.overallStatus}
                hasData={summary.totalConducted > 0}
                size="lg"
              />
              <p className="text-xs text-slate-300 max-w-[220px] pt-0.5">
                {summary.totalConducted === 0
                  ? 'Log your first class to calculate risk.'
                  : summary.overallPercentage < targetPercentage
                  ? `Attend ${summary.overallRequiredClasses ?? 'all'} consecutive classes to reach ${targetPercentage}% overall.`
                  : summary.overallSafeToMiss === Infinity
                  ? 'All targets satisfied.'
                  : `Overall buffer: can miss ${summary.overallSafeToMiss} ${summary.overallSafeToMiss === 1 ? 'class' : 'classes'} safely.`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Total Subjects</span>
            <Layers className="w-4 h-4 text-violet-500" />
          </div>
          <div className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-white mt-2 tabular-nums">
            {summary.totalSubjects}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Active courses</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Overall Rate</span>
            <ShieldCheck className="w-4 h-4 text-violet-500" />
          </div>
          <div className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-white mt-2 tabular-nums">
            {summary.overallPercentage}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Target: {targetPercentage}%
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Conducted</span>
            <BookOpen className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-white mt-2 tabular-nums">
            {summary.totalConducted}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Total classes</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Attended</span>
            <CalendarCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-2 tabular-nums">
            {summary.totalAttended}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Present sessions</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Missed</span>
            <CalendarX className="w-4 h-4 text-rose-500" />
          </div>
          <div className="font-display text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-2 tabular-nums">
            {summary.totalMissed}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Absent sessions</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Status</span>
            <AlertTriangle className="w-4 h-4 text-orange-500" />
          </div>
          <div className="mt-2.5">
            <RiskBadge
              riskLevel={summary.overallRiskLevel}
              label={summary.overallStatus}
              hasData={summary.totalConducted > 0}
              size="lg"
            />
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
            {summary.counts.critical} Critical • {summary.counts.warning} Warn
          </div>
        </div>
      </div>

      {/* Priority AI Alerts Strip */}
      {alerts.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3.5">
            <div>
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                Smart AI Alerts
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Prioritized notifications based on threshold margin &amp; trend velocity
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('alerts')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
            >
              View all alerts <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            {alerts.slice(0, 3).map((alert) => {
              const colorClasses =
                alert.riskLevel === RISK_LEVELS.CRITICAL
                  ? 'border-rose-200 bg-rose-50/70 dark:border-rose-500/30 dark:bg-rose-500/10'
                  : alert.riskLevel === RISK_LEVELS.WARNING
                  ? 'border-orange-200 bg-orange-50/70 dark:border-orange-500/30 dark:bg-orange-500/10'
                  : 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10';
              return (
                <div key={alert.id} className={`rounded-xl border p-3.5 ${colorClasses}`}>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <RiskBadge riskLevel={alert.riskLevel} label={alert.riskLabel} />
                    <span className="text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200">
                      {alert.percentage}%
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#0F172A] dark:text-white leading-snug">
                    {alert.message}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                    {alert.action}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                Subject-wise Attendance Overview
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dashed line marks your {targetPercentage}% minimum requirement
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
            >
              Deep Analytics →
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                  formatter={(value, _name, props) => [`${value}%`, props.payload.fullName]}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    border: '1px solid rgba(139,92,246,0.35)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
                <ReferenceLine
                  y={targetPercentage}
                  stroke="#8B5CF6"
                  strokeDasharray="5 4"
                  strokeWidth={2}
                />
                <Bar dataKey="percentage" radius={[8, 8, 0, 0]} maxBarSize={44}>
                  {barData.map((entry, idx) => (
                    <Cell
                      key={`bar-${idx}`}
                      fill={entry.hasData ? RISK_HEX[entry.riskLevel] : '#94A3B8'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm flex flex-col">
          <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
            Risk Distribution
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
            Subjects grouped by risk tier
          </p>
          <div className="flex-1 min-h-[200px]">
            {pieData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No conducted classes yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={4}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      border: '1px solid rgba(139,92,246,0.35)',
                      borderRadius: '12px',
                      color: '#F8FAFC',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-center text-xs">
            <div>
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-1" />
              <span className="font-semibold">{summary.counts.safe}</span> Safe
            </div>
            <div>
              <span className="inline-block w-2 h-2 rounded-full bg-orange-500 mr-1" />
              <span className="font-semibold">{summary.counts.warning}</span> Warn
            </div>
            <div>
              <span className="inline-block w-2 h-2 rounded-full bg-rose-500 mr-1" />
              <span className="font-semibold">{summary.counts.critical}</span> Crit
            </div>
          </div>
        </div>
      </div>

      {/* Quick Subject Tracker */}
      <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
              Quick Subject Attendance Log
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tap +Attended or +Missed to log today&apos;s lecture and recalculate all forecasts instantly
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('attendance')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Manage Subjects
          </button>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {subjects.map((subject) => {
            const barColor = !subject.hasData
              ? 'bg-slate-300 dark:bg-slate-700'
              : subject.riskLevel === RISK_LEVELS.CRITICAL
              ? 'bg-rose-500'
              : subject.riskLevel === RISK_LEVELS.WARNING
              ? 'bg-orange-500'
              : 'bg-emerald-500';

            return (
              <div
                key={subject.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#131C35]/70 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      {subject.code && (
                        <span className="text-[11px] font-mono font-semibold text-violet-600 dark:text-violet-300">
                          {subject.code}
                        </span>
                      )}
                      <h4 className="font-display font-bold text-sm text-[#0F172A] dark:text-white truncate">
                        {subject.name}
                      </h4>
                    </div>
                    <RiskBadge
                      riskLevel={subject.riskLevel}
                      label={subject.riskLabel}
                      hasData={subject.hasData}
                    />
                  </div>

                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-white tabular-nums">
                      {subject.hasData ? `${subject.percentage}%` : '--'}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {subject.attendedClasses} / {subject.totalClasses} classes
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-2">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${Math.min(100, subject.percentage)}%` }}
                    />
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 leading-snug">
                    {subject.recommendation}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onQuickLog(subject.id, true)}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    +1 Attended
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickLog(subject.id, false)}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/15 dark:hover:bg-rose-500/25 text-rose-700 dark:text-rose-300 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    +1 Missed
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
