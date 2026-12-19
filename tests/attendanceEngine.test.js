import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRequiredClasses,
  calculateSafeSkipBuffer,
  analyzeSubject,
  analyzePortfolio,
  simulateScenario,
  computeProgressSeries,
  RISK_LEVELS,
} from '../src/utils/attendanceEngine.js';

test('calculateRequiredClasses matches exact formula and boundary cases', () => {
  // 21/32 = 65.625% vs 75% -> ceil((75*32 - 2100) / 25) = ceil(300 / 25) = 12
  assert.deepEqual(calculateRequiredClasses(21, 32, 75), {
    required: 12,
    isImpossible: false,
  });
  // Verify: (21 + 12) / (32 + 12) = 33 / 44 = 75%
  assert.equal((21 + 12) / (32 + 12), 0.75);

  // 18/25 = 72% vs 75% -> ceil((75*25 - 1800) / 25) = ceil(75 / 25) = 3
  assert.deepEqual(calculateRequiredClasses(18, 25, 75), {
    required: 3,
    isImpossible: false,
  });

  // Already at or above target -> 0
  assert.deepEqual(calculateRequiredClasses(15, 20, 75), {
    required: 0,
    isImpossible: false,
  });

  // 100% target impossible if already missed >= 1 class
  assert.deepEqual(calculateRequiredClasses(9, 10, 100), {
    required: null,
    isImpossible: true,
  });
});

test('calculateSafeSkipBuffer returns exact consecutive classes that can be missed', () => {
  // 30/34 = 88.24% vs 75% -> floor((3000 - 2550) / 75) = floor(450 / 75) = 6
  // Check: 30 / (34 + 6) = 30 / 40 = 75%
  assert.equal(calculateSafeSkipBuffer(30, 34, 75), 6);

  // 23/30 = 76.67% vs 75% -> floor((2300 - 2250) / 75) = floor(50 / 75) = 0
  // Missing 1 class gives 23/31 = 74.19% (< 75%)
  assert.equal(calculateSafeSkipBuffer(23, 30, 75), 0);

  // Below target -> 0
  assert.equal(calculateSafeSkipBuffer(10, 20, 75), 0);
});

test('analyzeSubject categorizes Safe, Warning, Critical, and handles 0 classes', () => {
  const safeSubj = analyzeSubject(
    { id: '1', name: 'DSA', totalClasses: 34, attendedClasses: 30, recentHistory: ['P', 'P', 'P'] },
    75
  );
  assert.equal(safeSubj.riskLevel, RISK_LEVELS.SAFE);
  assert.equal(safeSubj.safeToMiss, 6);
  assert.equal(safeSubj.dropsBelowTargetOnMiss, false);

  const warningSubj = analyzeSubject(
    { id: '2', name: 'CN', totalClasses: 30, attendedClasses: 23, recentHistory: ['P', 'A', 'P'] },
    75
  );
  assert.equal(warningSubj.riskLevel, RISK_LEVELS.WARNING);
  assert.equal(warningSubj.dropsBelowTargetOnMiss, true);

  const criticalSubj = analyzeSubject(
    { id: '3', name: 'ML', totalClasses: 32, attendedClasses: 21, recentHistory: ['A', 'A'] },
    75
  );
  assert.equal(criticalSubj.riskLevel, RISK_LEVELS.CRITICAL);
  assert.equal(criticalSubj.requiredClasses, 12);

  const emptySubj = analyzeSubject(
    { id: '4', name: 'New', totalClasses: 0, attendedClasses: 0 },
    75
  );
  assert.equal(emptySubj.hasData, false);
  assert.equal(emptySubj.percentage, 0);
});

test('analyzePortfolio aggregates totals and sorts alerts by severity', () => {
  const portfolio = analyzePortfolio(
    [
      { id: 's1', name: 'Safe Subj', totalClasses: 20, attendedClasses: 18 },
      { id: 's2', name: 'Critical Subj', totalClasses: 20, attendedClasses: 12 },
      { id: 's3', name: 'Warning Subj', totalClasses: 20, attendedClasses: 15 },
    ],
    75
  );
  assert.equal(portfolio.summary.totalSubjects, 3);
  assert.equal(portfolio.summary.totalConducted, 60);
  assert.equal(portfolio.summary.totalAttended, 45);
  assert.equal(portfolio.summary.totalMissed, 15);
  assert.equal(portfolio.summary.overallPercentage, 75);
  assert.equal(portfolio.alerts[0].riskLevel, RISK_LEVELS.CRITICAL);
  assert.equal(portfolio.alerts[1].riskLevel, RISK_LEVELS.WARNING);
  assert.equal(portfolio.alerts[2].riskLevel, RISK_LEVELS.SAFE);
});

test('simulateScenario computes projected future attendance accurately', () => {
  const res = simulateScenario(21, 32, 12, 0, 75);
  assert.equal(res.projectedPercentage, 75);
  assert.equal(res.meetsTarget, true);

  const missRes = simulateScenario(23, 30, 0, 1, 75);
  assert.equal(missRes.projectedPercentage, 74.2);
  assert.equal(missRes.meetsTarget, false);
});

test('computeProgressSeries builds dynamic trajectory ending at live overall attendance', () => {
  assert.deepEqual(computeProgressSeries([], 75), []);

  const series = computeProgressSeries(
    [
      { id: '1', totalClasses: 10, attendedClasses: 8, recentHistory: ['P', 'A', 'P'] },
      { id: '2', totalClasses: 10, attendedClasses: 7, recentHistory: ['A', 'P', 'A'] },
    ],
    75
  );
  assert.equal(series.length, 4);
  assert.equal(series[series.length - 1].week, 'Live Now');
  assert.equal(series[series.length - 1].attendance, 75);
});
