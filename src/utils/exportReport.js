/**
 * Export utilities for downloading CSV and formatted HTML attendance reports.
 */

function escapeCsv(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadCsvReport(profile, portfolio) {
  const generatedAt = new Date().toLocaleString();
  const lines = [
    ['AttendAI - Smart Attendance Risk Report'],
    ['Generated At', generatedAt],
    ['Student Name', profile.name],
    ['Department', profile.department],
    ['Semester', profile.semester],
    ['Roll Number', profile.rollNumber],
    ['Target Attendance (%)', profile.targetPercentage],
    ['Overall Attendance (%)', portfolio.summary.overallPercentage],
    ['Overall Status', portfolio.summary.overallStatus],
    [],
    [
      'Code',
      'Subject Name',
      'Total Conducted',
      'Attended',
      'Missed',
      'Attendance (%)',
      'Risk Level',
      'Risk Score (%)',
      'Classes Needed for Target',
      'Safe Skip Buffer',
      'Next Class Miss (%)',
      'Recommendation',
    ],
    ...portfolio.subjects.map((s) => [
      s.code || '-',
      s.name,
      s.totalClasses,
      s.attendedClasses,
      s.missedClasses,
      s.percentage,
      s.riskLabel,
      s.riskProbability,
      s.isTargetImpossible ? 'Impossible (100% target)' : s.requiredClasses,
      s.safeToMiss === Infinity ? 'Unlimited' : s.safeToMiss,
      s.nextMissPercentage,
      s.recommendation,
    ]),
  ];

  const csvContent = lines.map((row) => row.map(escapeCsv).join(',')).join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = (profile.name || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `attendai-report-${safeName}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function downloadPrintableReport(profile, portfolio) {
  const generatedAt = new Date().toLocaleString();
  const rowsHtml = portfolio.subjects
    .map(
      (s) => `
      <tr>
        <td><strong>${escapeHtml(s.name)}</strong>${s.code ? ` <span style="color:#64748b">(${escapeHtml(s.code)})</span>` : ''}</td>
        <td>${s.attendedClasses} / ${s.totalClasses}</td>
        <td><strong>${s.percentage}%</strong></td>
        <td><span class="badge ${escapeHtml(s.riskLevel)}">${escapeHtml(s.riskLabel)}</span></td>
        <td>${s.requiredClasses > 0 ? `Attend ${s.requiredClasses}` : s.safeToMiss === Infinity ? 'Unlimited buffer' : `Can miss ${s.safeToMiss}`}</td>
        <td>${escapeHtml(s.recommendation)}</td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>AttendAI Report - ${escapeHtml(profile.name)}</title>
  <style>
    body { font-family: Inter, system-ui, sans-serif; color: #0f172a; margin: 36px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { font-size: 24px; font-weight: 800; color: #0f172a; }
    .brand span { color: #7c3aed; }
    .meta { font-size: 13px; color: #475569; text-align: right; }
    .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
    .card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; background: #f8fafc; }
    .card-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; }
    .card-val { font-size: 22px; font-weight: 700; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { border-bottom: 1px solid #e2e8f0; padding: 10px 8px; text-align: left; vertical-align: top; }
    th { background: #0f172a; color: #fff; font-weight: 600; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; }
    .safe { background: #dcfce7; color: #166534; }
    .warning { background: #ffedd5; color: #9a3412; }
    .critical { background: #fee2e2; color: #991b1b; }
    .footer { margin-top: 28px; font-size: 11px; color: #64748b; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">Attend<span>AI</span> — Attendance Risk Report</div>
      <div style="font-size:13px; color:#475569; margin-top:4px;">${escapeHtml(profile.name)} • ${escapeHtml(profile.department)} • ${escapeHtml(profile.semester)} (${escapeHtml(profile.rollNumber)})</div>
    </div>
    <div class="meta">
      <div>Generated: ${escapeHtml(generatedAt)}</div>
      <div>Target Requirement: <strong>${profile.targetPercentage}%</strong></div>
    </div>
  </div>
  <div class="cards">
    <div class="card"><div class="card-label">Overall Attendance</div><div class="card-val">${portfolio.summary.overallPercentage}%</div></div>
    <div class="card"><div class="card-label">Total Conducted</div><div class="card-val">${portfolio.summary.totalConducted}</div></div>
    <div class="card"><div class="card-label">Attended / Missed</div><div class="card-val">${portfolio.summary.totalAttended} / ${portfolio.summary.totalMissed}</div></div>
    <div class="card"><div class="card-label">Status</div><div class="card-val">${escapeHtml(portfolio.summary.overallStatus)}</div></div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Subject</th>
        <th>Attended / Total</th>
        <th>Current %</th>
        <th>Risk</th>
        <th>Forecast</th>
        <th>Action Recommendation</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="footer">
    Note: Recovery counts and skip buffers are deterministic mathematical calculations. Risk probabilities are heuristic client-side indicators derived from threshold margin and recent attendance trend.
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = (profile.name || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `attendai-report-${safeName}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
