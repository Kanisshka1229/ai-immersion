import React from 'react';
import { CheckCircle2, AlertTriangle, XOctagon, MinusCircle } from 'lucide-react';
import { RISK_LEVELS } from '../utils/attendanceEngine';

export default function RiskBadge({ riskLevel, label, hasData = true, size = 'sm' }) {
  if (!hasData) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 ${
          size === 'lg' ? 'px-3.5 py-1.5 text-xs' : 'px-2.5 py-0.5 text-[11px]'
        }`}
      >
        <MinusCircle className="w-3.5 h-3.5" />
        {label || 'No Data'}
      </span>
    );
  }

  const styles = {
    [RISK_LEVELS.SAFE]: {
      wrapper:
        'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
      Icon: CheckCircle2,
      defaultLabel: 'Safe',
    },
    [RISK_LEVELS.WARNING]: {
      wrapper:
        'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30',
      Icon: AlertTriangle,
      defaultLabel: 'Warning',
    },
    [RISK_LEVELS.CRITICAL]: {
      wrapper:
        'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
      Icon: XOctagon,
      defaultLabel: 'Critical',
    },
  };

  const config = styles[riskLevel] || styles[RISK_LEVELS.SAFE];
  const { Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${config.wrapper} ${
        size === 'lg' ? 'px-3.5 py-1.5 text-xs' : 'px-2.5 py-0.5 text-[11px]'
      }`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{label || config.defaultLabel}</span>
    </span>
  );
}
