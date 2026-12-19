import React, { useState } from 'react';
import { BellRing, CheckCircle2, AlertTriangle, XOctagon, ArrowRight } from 'lucide-react';
import RiskBadge from './RiskBadge';
import EmptyState from './EmptyState';
import { RISK_LEVELS } from '../utils/attendanceEngine';

export default function AlertsView({
  portfolio,
  targetPercentage,
  onNavigate,
  onResetDemo,
}) {
  const [filter, setFilter] = useState('all');
  const { alerts, summary, subjects } = portfolio;

  if (subjects.length === 0) {
    return (
      <EmptyState
        onAddSubject={() => onNavigate('attendance')}
        onResetDemo={onResetDemo}
      />
    );
  }

  const filteredAlerts =
    filter === 'all' ? alerts : alerts.filter((a) => a.riskLevel === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Filter Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center">
            <BellRing className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-[#0F172A] dark:text-white">
              Smart Notification Center
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Automated alerts calibrated to your {targetPercentage}% minimum threshold
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: `All (${alerts.length})` },
            { id: RISK_LEVELS.CRITICAL, label: `Critical (${summary.counts.critical})` },
            { id: RISK_LEVELS.WARNING, label: `Warning (${summary.counts.warning})` },
            { id: RISK_LEVELS.SAFE, label: `Safe (${summary.counts.safe})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#0F172A] text-white dark:bg-violet-600'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts Feed */}
      {filteredAlerts.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          No alerts in this category right now.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAlerts.map((alert) => {
            const isCrit = alert.riskLevel === RISK_LEVELS.CRITICAL;
            const isWarn = alert.riskLevel === RISK_LEVELS.WARNING;

            const containerClass = isCrit
              ? 'border-rose-200 bg-rose-50/70 dark:border-rose-500/35 dark:bg-rose-500/10'
              : isWarn
              ? 'border-orange-200 bg-orange-50/70 dark:border-orange-500/35 dark:bg-orange-500/10'
              : 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/35 dark:bg-emerald-500/10';

            const Icon = isCrit ? XOctagon : isWarn ? AlertTriangle : CheckCircle2;
            const iconColor = isCrit
              ? 'text-rose-600 dark:text-rose-400'
              : isWarn
              ? 'text-orange-600 dark:text-orange-400'
              : 'text-emerald-600 dark:text-emerald-400';

            return (
              <div
                key={alert.id}
                className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${containerClass}`}
              >
                <div className="flex items-start gap-3.5">
                  <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${iconColor}`} />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A] dark:text-white">
                        {alert.title}
                      </h3>
                      <RiskBadge riskLevel={alert.riskLevel} label={alert.riskLabel} />
                      <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                        {alert.percentage}%
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100">
                      {alert.message}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Recommendation: {alert.action}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('predictor')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0F172A] dark:text-white hover:border-violet-400 shrink-0 self-start sm:self-center cursor-pointer"
                >
                  Simulate
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
