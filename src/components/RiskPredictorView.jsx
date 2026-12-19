import React, { useState } from 'react';
import {
  Activity,
  BrainCircuit,
  Calculator,
  Info,
  SlidersHorizontal,
  TrendingDown,
  TrendingUp,
  Minus,
} from 'lucide-react';
import RiskBadge from './RiskBadge';
import EmptyState from './EmptyState';
import { RISK_LEVELS, simulateScenario } from '../utils/attendanceEngine';

export default function RiskPredictorView({
  portfolio,
  targetPercentage,
  onNavigate,
  onResetDemo,
}) {
  const { subjects, summary } = portfolio;
  const [selectedSubjectId, setSelectedSubjectId] = useState('overall');
  const [attendNext, setAttendNext] = useState(3);
  const [missNext, setMissNext] = useState(1);

  if (subjects.length === 0) {
    return (
      <EmptyState
        onAddSubject={() => onNavigate('attendance')}
        onResetDemo={onResetDemo}
      />
    );
  }

  const activeSubject =
    selectedSubjectId === 'overall'
      ? null
      : subjects.find((s) => s.id === selectedSubjectId) || null;
  const effectiveSelectedId = activeSubject ? activeSubject.id : 'overall';

  const baseAttended = activeSubject ? activeSubject.attendedClasses : summary.totalAttended;
  const baseTotal = activeSubject ? activeSubject.totalClasses : summary.totalConducted;
  const basePct = activeSubject ? activeSubject.percentage : summary.overallPercentage;

  const simulation = simulateScenario(
    baseAttended,
    baseTotal,
    attendNext,
    missNext,
    targetPercentage
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Methodology Transparency Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1E1B4B] text-white p-5 sm:p-6 border border-violet-500/25 shadow-md">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center shrink-0">
            <Info className="w-5 h-5 text-violet-300" />
          </div>
          <div className="space-y-2 text-xs sm:text-sm">
            <div className="font-display font-bold text-base text-white">
              Transparent Prediction Architecture: Mathematical vs. Algorithmic Risk
            </div>
            <div className="grid md:grid-cols-2 gap-3 text-slate-300">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="font-semibold text-violet-200 flex items-center gap-1.5 mb-1">
                  <Calculator className="w-3.5 h-3.5" />
                  1. Exact Mathematical Forecasting (Deterministic)
                </span>
                Required consecutive classes, safe skip buffers, and next-class deltas are computed using exact algebraic formulas with zero guesswork.
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="font-semibold text-violet-200 flex items-center gap-1.5 mb-1">
                  <BrainCircuit className="w-3.5 h-3.5" />
                  2. Algorithmic Risk Score (Client-Side Heuristic)
                </span>
                Risk probability (0–99%) &amp; trend velocity use a deterministic logistic scoring model over margin, recent miss streak, and 5-class momentum—distinct from a server-trained ML model.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive What-If Scenario Simulator */}
      <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white">
                What-If Attendance Simulator
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Test how attending or missing upcoming classes shifts your percentage
              </p>
            </div>
          </div>

          <select
            value={effectiveSelectedId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="overall">Overall Portfolio ({summary.overallPercentage}%)</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.percentage}%)
              </option>
            ))}
          </select>
        </div>

        <div className="grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-emerald-700 dark:text-emerald-300">
                  Upcoming Classes Attended
                </span>
                <span className="font-mono text-[#0F172A] dark:text-white">+{attendNext}</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={attendNext}
                onChange={(e) => setAttendNext(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-rose-700 dark:text-rose-300">
                  Upcoming Classes Missed
                </span>
                <span className="font-mono text-[#0F172A] dark:text-white">+{missNext}</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                value={missNext}
                onChange={(e) => setMissNext(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="md:col-span-5 rounded-2xl bg-slate-50 dark:bg-[#151F3A] border border-slate-200 dark:border-slate-700/80 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Simulated Outcome
              </span>
              <RiskBadge
                riskLevel={simulation.projectedStatus}
                label={
                  simulation.projectedStatus === RISK_LEVELS.CRITICAL
                    ? 'Critical'
                    : simulation.projectedStatus === RISK_LEVELS.WARNING
                    ? 'Warning'
                    : 'Safe'
                }
                hasData={simulation.projectedTotal > 0}
              />
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#0F172A] dark:text-white tabular-nums">
                {simulation.projectedPercentage}%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                from {basePct}% ({simulation.projectedAttended}/{simulation.projectedTotal})
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              {simulation.projectedTotal === 0
                ? 'Adjust sliders above to simulate upcoming classes.'
                : simulation.meetsTarget
                ? `Meets your ${targetPercentage}% minimum requirement (+${(simulation.projectedPercentage - targetPercentage).toFixed(1)}% margin).`
                : `Remains ${(targetPercentage - simulation.projectedPercentage).toFixed(1)}% below your ${targetPercentage}% target.`}
            </p>
          </div>
        </div>
      </div>

      {/* Subject-wise AI Risk Cards */}
      <div className="grid md:grid-cols-2 gap-5">
        {subjects.map((subject) => {
          const borderAccent = !subject.hasData
            ? 'border-slate-200 dark:border-slate-800'
            : subject.riskLevel === RISK_LEVELS.CRITICAL
            ? 'border-rose-300 dark:border-rose-500/40'
            : subject.riskLevel === RISK_LEVELS.WARNING
            ? 'border-orange-300 dark:border-orange-500/40'
            : 'border-emerald-300 dark:border-emerald-500/40';

          const TrendIcon =
            subject.trend.trendLabel === 'Improving'
              ? TrendingUp
              : subject.trend.trendLabel === 'Declining'
              ? TrendingDown
              : Minus;

          const trendColor =
            subject.trend.trendLabel === 'Improving'
              ? 'text-emerald-600 dark:text-emerald-400'
              : subject.trend.trendLabel === 'Declining'
              ? 'text-rose-600 dark:text-rose-400'
              : 'text-slate-500 dark:text-slate-400';

          return (
            <div
              key={subject.id}
              className={`rounded-2xl bg-white dark:bg-[#0F172A] border ${borderAccent} p-5 shadow-sm space-y-4`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    {subject.code && (
                      <span className="px-2 py-0.5 rounded-md bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 text-[11px] font-mono font-semibold">
                        {subject.code}
                      </span>
                    )}
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${trendColor}`}>
                      <TrendIcon className="w-3.5 h-3.5" />
                      {subject.trend.trendLabel}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0F172A] dark:text-white mt-1">
                    {subject.name}
                  </h3>
                </div>
                <RiskBadge
                  riskLevel={subject.riskLevel}
                  label={subject.riskLabel}
                  hasData={subject.hasData}
                  size="lg"
                />
              </div>

              {/* Risk Probability + Current Rate */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    Current Attendance
                  </div>
                  <div className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-white tabular-nums mt-0.5">
                    {subject.hasData ? `${subject.percentage}%` : '--'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {subject.attendedClasses} / {subject.totalClasses} classes
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    <span>Heuristic Risk Score</span>
                    <Activity className="w-3.5 h-3.5 text-violet-500" />
                  </div>
                  <div className="font-display text-2xl font-extrabold text-[#0F172A] dark:text-white tabular-nums mt-0.5">
                    {subject.hasData ? `${subject.riskProbability}%` : '--'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {subject.recentHistory && subject.recentHistory.length > 0 ? (
                      <span className="inline-flex items-center gap-1">
                        Recent:
                        {subject.recentHistory.slice(-5).map((item, idx) => (
                          <span
                            key={idx}
                            className={`inline-block w-4 h-4 rounded text-[10px] font-bold text-center leading-4 ${
                              item === 'P'
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                            }`}
                          >
                            {item}
                          </span>
                        ))}
                      </span>
                    ) : (
                      'No recent log sequence'
                    )}
                  </div>
                </div>
              </div>

              {/* Exact Mathematical Recommendations */}
              <div className="rounded-xl bg-violet-50/70 dark:bg-violet-500/10 border border-violet-200/80 dark:border-violet-500/25 p-3.5 space-y-2 text-xs">
                <div className="font-semibold text-[#0F172A] dark:text-white">
                  {subject.riskMessage}
                </div>
                <div className="text-violet-900 dark:text-violet-200 font-medium">
                  → {subject.recommendation}
                </div>
                {subject.hasData && (
                  <div className="pt-2 border-t border-violet-200/70 dark:border-violet-500/20 grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                    <div>
                      If miss next:{' '}
                      <strong className={subject.dropsBelowTargetOnMiss ? 'text-rose-600 dark:text-rose-400' : ''}>
                        {subject.nextMissPercentage}%
                      </strong>{' '}
                      ({subject.nextMissDelta}%)
                    </div>
                    <div>
                      If attend next:{' '}
                      <strong className="text-emerald-600 dark:text-emerald-400">
                        {subject.nextAttendPercentage}%
                      </strong>{' '}
                      (+{subject.nextAttendDelta}%)
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
