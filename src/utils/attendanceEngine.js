/**
 * AttendAI — Mathematical Forecasting & Algorithmic Risk Prediction Engine
 *
 * Explicitly separates:
 * 1. Exact Mathematical Predictions (deterministic algebraic formulas)
 * 2. Algorithmic Risk Scoring (client-side weighted logistic risk & trend heuristic)
 */

export const RISK_LEVELS = {
  SAFE: 'safe',
  WARNING: 'warning',
  CRITICAL: 'critical',
};

/**
 * Clamp a number between min and max.
 */
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Logistic sigmoid helper for client-side heuristic risk scoring.
 */
function sigmoid(z) {
  return 1 / (1 + Math.exp(-z));
}

/**
 * Calculate consecutive trailing absences from a history array of 'P' | 'A'.
 */
export function getTrailingAbsences(recentHistory = []) {
  let count = 0;
  for (let i = recentHistory.length - 1; i >= 0; i -= 1) {
    if (recentHistory[i] === 'A') {
      count += 1;
    } else {
      break;
    }
  }
  return count;
}

/**
 * Calculate recent attendance rate & momentum compared to overall attendance.
 */
export function analyzeTrend(overallPercentage, recentHistory = []) {
  if (!recentHistory || recentHistory.length === 0) {
    return {
      recentRate: null,
      momentum: 0,
      trendLabel: 'Stable',
      trailingAbsences: 0,
    };
  }

  const windowSlice = recentHistory.slice(-5);
  const recentPresent = windowSlice.filter((item) => item === 'P').length;
  const recentRate = (recentPresent / windowSlice.length) * 100;
  const momentum = recentRate - overallPercentage;
  const trailingAbsences = getTrailingAbsences(recentHistory);

  let trendLabel = 'Stable';
  if (momentum >= 6 && trailingAbsences === 0) {
    trendLabel = 'Improving';
  } else if (momentum <= -6 || trailingAbsences >= 2) {
    trendLabel = 'Declining';
  }

  return {
    recentRate: Number(recentRate.toFixed(1)),
    momentum: Number(momentum.toFixed(1)),
    trendLabel,
    trailingAbsences,
  };
}

/**
 * Exact mathematical calculation of consecutive classes needed to reach target %.
 * Formula: Ceiling[(Target * Total - 100 * Attended) / (100 - Target)]
 */
export function calculateRequiredClasses(attended, total, targetPercentage) {
  if (total <= 0) return { required: 0, isImpossible: false };

  const current = (attended / total) * 100;
  if (current >= targetPercentage - 1e-9) {
    return { required: 0, isImpossible: false };
  }

  if (targetPercentage >= 100) {
    return { required: null, isImpossible: true };
  }

  const numerator = targetPercentage * total - 100 * attended;
  const denominator = 100 - targetPercentage;
  const required = Math.max(0, Math.ceil(numerator / denominator - 1e-9));

  return { required, isImpossible: false };
}

/**
 * Exact mathematical calculation of consecutive classes that can be missed
 * while remaining at or above targetPercentage.
 * Formula: Floor[(100 * Attended - Target * Total) / Target]
 */
export function calculateSafeSkipBuffer(attended, total, targetPercentage) {
  if (total <= 0) return 0;
  if (targetPercentage <= 0) return Infinity;

  const current = (attended / total) * 100;
  if (current < targetPercentage - 1e-9) return 0;

  const buffer = Math.floor((100 * attended - targetPercentage * total) / targetPercentage + 1e-9);
  return Math.max(0, buffer);
}

/**
 * Evaluate full deterministic math + algorithmic AI risk profile for a single subject.
 */
export function analyzeSubject(subject, targetPercentage = 75) {
  const total = Number(subject.totalClasses) || 0;
  const attended = Math.min(total, Math.max(0, Number(subject.attendedClasses) || 0));
  const missed = Math.max(0, total - attended);
  const hasData = total > 0;

  const percentage = hasData ? (attended / total) * 100 : 0;
  const roundedPercentage = Number(percentage.toFixed(1));

  // 1. Exact Mathematical Predictions
  const { required: requiredClasses, isImpossible: isTargetImpossible } =
    calculateRequiredClasses(attended, total, targetPercentage);
  const safeToMiss = calculateSafeSkipBuffer(attended, total, targetPercentage);

  const nextMissPercentage = ((attended / (total + 1)) * 100);
  const nextMissDelta = hasData ? nextMissPercentage - percentage : 0;
  const dropsBelowTargetOnMiss = hasData && percentage >= targetPercentage && nextMissPercentage < targetPercentage;

  const nextAttendPercentage = (((attended + 1) / (total + 1)) * 100);
  const nextAttendDelta = hasData ? nextAttendPercentage - percentage : 100;

  // 2. Risk Category Classification
  let riskLevel = RISK_LEVELS.SAFE;
  let riskLabel = 'Safe';
  if (!hasData) {
    riskLevel = RISK_LEVELS.SAFE;
    riskLabel = 'No Data';
  } else if (percentage < targetPercentage - 1e-9) {
    riskLevel = RISK_LEVELS.CRITICAL;
    riskLabel = 'Critical';
  } else if (
    percentage < targetPercentage + 5 - 1e-9 ||
    safeToMiss === 0 ||
    dropsBelowTargetOnMiss
  ) {
    riskLevel = RISK_LEVELS.WARNING;
    riskLabel = 'Warning';
  }

  // 3. Client-Side Algorithmic Risk & Trend Heuristic (non-ML transparent scoring)
  const margin = percentage - targetPercentage;
  const trend = analyzeTrend(percentage, subject.recentHistory);

  let riskProbability = 0;
  if (hasData) {
    const z =
      -0.35 * margin +
      0.45 * trend.trailingAbsences -
      0.08 * trend.momentum +
      (dropsBelowTargetOnMiss ? 0.9 : 0);
    riskProbability = clamp(Math.round(sigmoid(z) * 100), 2, 99);
  }

  // 4. Personalized Natural-Language Risk Explanation & Recommendation
  let riskMessage = '';
  let recommendation = '';
  let alertText = '';

  if (!hasData) {
    riskMessage = `No classes have been conducted in ${subject.name} yet.`;
    recommendation = 'Log your first class session to start mathematical and trend forecasting.';
    alertText = `${subject.name}: awaiting first class record.`;
  } else if (riskLevel === RISK_LEVELS.CRITICAL) {
    const deficit = (targetPercentage - percentage).toFixed(1);
    riskMessage = `Attendance is ${roundedPercentage}%, which is ${deficit}% below the ${targetPercentage}% requirement.`;
    if (isTargetImpossible) {
      recommendation = `100% target cannot be recovered mathematically since ${missed} class(es) were already missed.`;
      alertText = `Your ${subject.name} attendance is ${roundedPercentage}% (below ${targetPercentage}%). Target 100% requires perfect history.`;
    } else {
      recommendation = `Attend your next ${requiredClasses} consecutive ${requiredClasses === 1 ? 'class' : 'classes'} without missing to reach ${targetPercentage}%.`;
      alertText = `Your ${subject.name} attendance is currently ${roundedPercentage}% (below ${targetPercentage}%). Attend your next ${requiredClasses} ${requiredClasses === 1 ? 'class' : 'classes'} to recover.`;
    }
  } else if (riskLevel === RISK_LEVELS.WARNING) {
    riskMessage =
      safeToMiss === 0
        ? `At ${roundedPercentage}%, you have zero skip buffer above ${targetPercentage}%.`
        : `At ${roundedPercentage}%, your attendance is within 5% of the ${targetPercentage}% limit.`;
    recommendation = dropsBelowTargetOnMiss
      ? `Avoid missing the next class — it would drop you to ${nextMissPercentage.toFixed(1)}% (below ${targetPercentage}%).`
      : `You can miss at most ${safeToMiss} ${safeToMiss === 1 ? 'class' : 'classes'}, then must attend to stay safely above ${targetPercentage}%.`;
    alertText = `Your attendance in ${subject.name} (${roundedPercentage}%) is approaching the ${targetPercentage}% minimum limit.`;
  } else {
    riskMessage = `Strong standing at ${roundedPercentage}% (+${margin.toFixed(1)}% above ${targetPercentage}%).`;
    recommendation =
      safeToMiss === Infinity
        ? 'All attendance thresholds are satisfied.'
        : `You can miss up to ${safeToMiss} consecutive ${safeToMiss === 1 ? 'class' : 'classes'} and still stay at or above ${targetPercentage}%.`;
    alertText = `Your ${subject.name} attendance is safe at ${roundedPercentage}% (${safeToMiss}-class buffer).`;
  }

  return {
    ...subject,
    totalClasses: total,
    attendedClasses: attended,
    missedClasses: missed,
    hasData,
    percentage: roundedPercentage,
    margin: Number(margin.toFixed(1)),
    requiredClasses,
    isTargetImpossible,
    safeToMiss,
    nextMissPercentage: Number(nextMissPercentage.toFixed(1)),
    nextMissDelta: Number(nextMissDelta.toFixed(1)),
    dropsBelowTargetOnMiss,
    nextAttendPercentage: Number(nextAttendPercentage.toFixed(1)),
    nextAttendDelta: Number(nextAttendDelta.toFixed(1)),
    riskLevel,
    riskLabel,
    riskProbability,
    trend,
    riskMessage,
    recommendation,
    alertText,
  };
}

/**
 * Compute aggregate dashboard statistics, prioritized alerts, and improvement plan.
 */
export function analyzePortfolio(subjects = [], targetPercentage = 75) {
  const analyzedSubjects = subjects.map((subject) => analyzeSubject(subject, targetPercentage));

  const totalSubjects = analyzedSubjects.length;
  const totalConducted = analyzedSubjects.reduce((sum, s) => sum + s.totalClasses, 0);
  const totalAttended = analyzedSubjects.reduce((sum, s) => sum + s.attendedClasses, 0);
  const totalMissed = Math.max(0, totalConducted - totalAttended);

  const overallPercentage =
    totalConducted > 0 ? Number(((totalAttended / totalConducted) * 100).toFixed(1)) : 0;

  const { required: overallRequiredClasses, isImpossible: overallTargetImpossible } =
    calculateRequiredClasses(totalAttended, totalConducted, targetPercentage);
  const overallSafeToMiss = calculateSafeSkipBuffer(
    totalAttended,
    totalConducted,
    targetPercentage
  );

  const counts = {
    safe: analyzedSubjects.filter((s) => s.hasData && s.riskLevel === RISK_LEVELS.SAFE).length,
    warning: analyzedSubjects.filter((s) => s.hasData && s.riskLevel === RISK_LEVELS.WARNING).length,
    critical: analyzedSubjects.filter((s) => s.hasData && s.riskLevel === RISK_LEVELS.CRITICAL).length,
    noData: analyzedSubjects.filter((s) => !s.hasData).length,
  };

  let overallStatus = 'No Data';
  let overallRiskLevel = RISK_LEVELS.SAFE;
  if (totalConducted > 0) {
    if (overallPercentage < targetPercentage - 1e-9 || counts.critical > 0 && overallPercentage < targetPercentage) {
      overallStatus = 'Critical';
      overallRiskLevel = RISK_LEVELS.CRITICAL;
    } else if (
      overallPercentage < targetPercentage + 5 - 1e-9 ||
      counts.critical > 0 ||
      counts.warning > 0
    ) {
      overallStatus = overallPercentage < targetPercentage + 5 ? 'Warning' : 'Needs Attention';
      overallRiskLevel = RISK_LEVELS.WARNING;
    } else {
      overallStatus = 'Safe';
      overallRiskLevel = RISK_LEVELS.SAFE;
    }
  }

  // Generate prioritized smart alerts: Critical -> Warning -> Safe
  const priorityOrder = {
    [RISK_LEVELS.CRITICAL]: 0,
    [RISK_LEVELS.WARNING]: 1,
    [RISK_LEVELS.SAFE]: 2,
  };

  const alerts = analyzedSubjects
    .filter((s) => s.hasData)
    .sort((a, b) => {
      if (priorityOrder[a.riskLevel] !== priorityOrder[b.riskLevel]) {
        return priorityOrder[a.riskLevel] - priorityOrder[b.riskLevel];
      }
      return b.riskProbability - a.riskProbability;
    })
    .map((s) => ({
      id: `alert-${s.id}`,
      subjectId: s.id,
      subjectName: s.name,
      riskLevel: s.riskLevel,
      riskLabel: s.riskLabel,
      percentage: s.percentage,
      riskProbability: s.riskProbability,
      title:
        s.riskLevel === RISK_LEVELS.CRITICAL
          ? `Action Required: ${s.name}`
          : s.riskLevel === RISK_LEVELS.WARNING
          ? `Threshold Watch: ${s.name}`
          : `On Track: ${s.name}`,
      message: s.alertText,
      action: s.recommendation,
    }));

  // Improvement suggestions ranked by urgency
  const suggestions = [];
  if (totalConducted > 0 && overallPercentage < targetPercentage) {
    suggestions.push({
      id: 'overall-deficit',
      priority: 'high',
      title: `Overall attendance is ${overallPercentage}% (below ${targetPercentage}%)`,
      detail: overallTargetImpossible
        ? 'Reach 100% is not feasible; aim to maximize attendance across all remaining classes.'
        : `Attend ${overallRequiredClasses} consecutive classes across your schedule to bring overall attendance to ${targetPercentage}%.`,
    });
  }

  analyzedSubjects
    .filter((s) => s.hasData && s.riskLevel === RISK_LEVELS.CRITICAL)
    .sort((a, b) => a.percentage - b.percentage)
    .forEach((s) => {
      suggestions.push({
        id: `recover-${s.id}`,
        priority: 'high',
        title: `Recover ${s.name} (${s.percentage}%)`,
        detail: s.recommendation,
      });
    });

  analyzedSubjects
    .filter((s) => s.hasData && s.riskLevel === RISK_LEVELS.WARNING)
    .sort((a, b) => a.percentage - b.percentage)
    .forEach((s) => {
      suggestions.push({
        id: `stabilize-${s.id}`,
        priority: 'medium',
        title: `Build buffer in ${s.name} (${s.percentage}%)`,
        detail: s.dropsBelowTargetOnMiss
          ? `Currently 1 miss away from dropping below ${targetPercentage}%. Attending the next 2 classes will raise your rate to ${(((s.attendedClasses + 2) / (s.totalClasses + 2)) * 100).toFixed(1)}%.`
          : s.recommendation,
      });
    });

  if (suggestions.length === 0 && totalConducted > 0) {
    suggestions.push({
      id: 'maintain-momentum',
      priority: 'low',
      title: 'All subjects are safely above threshold',
      detail: `Your overall attendance is ${overallPercentage}%. Keep attending consistently to preserve your ${overallSafeToMiss === Infinity ? 'full' : `${overallSafeToMiss}-class`} overall buffer.`,
    });
  }

  return {
    subjects: analyzedSubjects,
    summary: {
      totalSubjects,
      totalConducted,
      totalAttended,
      totalMissed,
      overallPercentage,
      overallRequiredClasses,
      overallSafeToMiss,
      overallStatus,
      overallRiskLevel,
      counts,
    },
    alerts,
    suggestions,
  };
}

/**
 * Simulate what happens if the student attends `attendNext` and misses `missNext` upcoming classes.
 */
export function simulateScenario(attended, total, attendNext, missNext, targetPercentage = 75) {
  const extraAttended = Math.max(0, Number(attendNext) || 0);
  const extraMissed = Math.max(0, Number(missNext) || 0);
  const projectedAttended = attended + extraAttended;
  const projectedTotal = total + extraAttended + extraMissed;
  const projectedPercentage =
    projectedTotal > 0 ? Number(((projectedAttended / projectedTotal) * 100).toFixed(1)) : 0;

  let projectedStatus = RISK_LEVELS.SAFE;
  if (projectedTotal > 0) {
    if (projectedPercentage < targetPercentage - 1e-9) {
      projectedStatus = RISK_LEVELS.CRITICAL;
    } else if (projectedPercentage < targetPercentage + 5 - 1e-9) {
      projectedStatus = RISK_LEVELS.WARNING;
    }
  }

  return {
    projectedAttended,
    projectedTotal,
    projectedPercentage,
    projectedStatus,
    meetsTarget: projectedTotal > 0 && projectedPercentage >= targetPercentage - 1e-9,
  };
}

/**
 * Derive an overall attendance progression series over the last up to 5 logged checkpoints
 * directly from each subject's counts and recentHistory ('P' | 'A').
 */
export function computeProgressSeries(subjects = [], targetPercentage = 75) {
  const activeSubjects = subjects.filter((s) => (Number(s.totalClasses) || 0) > 0);
  if (activeSubjects.length === 0) return [];

  const maxHistoryLen = Math.min(
    5,
    Math.max(0, ...activeSubjects.map((s) => (s.recentHistory || []).length))
  );

  const points = [];
  for (let stepsBack = maxHistoryLen; stepsBack >= 0; stepsBack -= 1) {
    let conductedAtStep = 0;
    let attendedAtStep = 0;

    for (const s of activeSubjects) {
      const total = Number(s.totalClasses) || 0;
      const attended = Math.min(total, Math.max(0, Number(s.attendedClasses) || 0));
      const history = Array.isArray(s.recentHistory) ? s.recentHistory : [];
      const sliceCount = Math.min(stepsBack, history.length, total);
      const trailingSlice = sliceCount > 0 ? history.slice(-sliceCount) : [];
      const trailingPresent = trailingSlice.filter((item) => item === 'P').length;

      const pastTotal = Math.max(0, total - sliceCount);
      const pastAttended = Math.min(pastTotal, Math.max(0, attended - trailingPresent));

      conductedAtStep += pastTotal;
      attendedAtStep += pastAttended;
    }

    if (conductedAtStep > 0) {
      points.push({
        week: stepsBack === 0 ? 'Live Now' : `Step -${stepsBack}`,
        target: targetPercentage,
        attendance: Number(((attendedAtStep / conductedAtStep) * 100).toFixed(1)),
      });
    }
  }

  return points;
}
