import React, { useEffect, useMemo, useState } from 'react';
import { DEFAULT_PROFILE, DEMO_SUBJECTS } from './data/demoData';
import { analyzePortfolio } from './utils/attendanceEngine';
import { downloadCsvReport, downloadPrintableReport } from './utils/exportReport';
import LandingPage from './components/LandingPage';
import SidebarLayout from './components/SidebarLayout';
import DashboardView from './components/DashboardView';
import AttendanceManagerView from './components/AttendanceManagerView';
import RiskPredictorView from './components/RiskPredictorView';
import AnalyticsView from './components/AnalyticsView';
import AlertsView from './components/AlertsView';
import ProfileView from './components/ProfileView';

const STORAGE_KEYS = {
  SUBJECTS: 'attendai_subjects_v1',
  PROFILE: 'attendai_profile_v1',
  THEME: 'attendai_theme_v1',
  STARTED: 'attendai_started_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [subjects, setSubjects] = useState(() => readStorage(STORAGE_KEYS.SUBJECTS, DEMO_SUBJECTS));
  const [profile, setProfile] = useState(() => readStorage(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE));
  const [darkMode, setDarkMode] = useState(() => readStorage(STORAGE_KEYS.THEME, false));
  const [showLanding, setShowLanding] = useState(() => !readStorage(STORAGE_KEYS.STARTED, false));
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(subjects));
    } catch {
      // ignore storage quota errors
    }
  }, [subjects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(darkMode));
    } catch {
      // ignore
    }
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const showToastMessage = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2600);
  };

  const portfolio = useMemo(
    () => analyzePortfolio(subjects, profile.targetPercentage),
    [subjects, profile.targetPercentage]
  );

  const handleEnterDashboard = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.STARTED, JSON.stringify(true));
    } catch {
      // ignore
    }
    setShowLanding(false);
    setActiveTab('dashboard');
  };

  const handleStartFresh = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.STARTED, JSON.stringify(true));
    } catch {
      // ignore
    }
    setSubjects([]);
    setShowLanding(false);
    setActiveTab('attendance');
    showToastMessage('Started with a clean slate. Add your first subject!');
  };

  const handleAddSubject = ({ name, code, totalClasses, attendedClasses }) => {
    const newSubject = {
      id: `subj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      code,
      totalClasses,
      attendedClasses,
      recentHistory:
        totalClasses === 0
          ? []
          : Array.from({ length: Math.min(5, totalClasses) }, (_, idx) =>
              idx < Math.round((attendedClasses / totalClasses) * Math.min(5, totalClasses))
                ? 'P'
                : 'A'
            ),
    };
    setSubjects((prev) => [newSubject, ...prev]);
    showToastMessage(`Added "${name}" to your attendance tracker.`);
  };

  const handleUpdateSubject = (id, updates) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              ...updates,
              recentHistory: updates.totalClasses === 0 ? [] : s.recentHistory,
            }
          : s
      )
    );
    showToastMessage(`Updated "${updates.name}".`);
  };

  const handleDeleteSubject = (id) => {
    const target = subjects.find((s) => s.id === id);
    setSubjects((prev) => prev.filter((s) => s.id !== id));
    if (target) {
      showToastMessage(`Removed "${target.name}".`);
    }
  };

  const handleQuickLog = (id, wasPresent) => {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextTotal = (Number(s.totalClasses) || 0) + 1;
        const nextAttended = (Number(s.attendedClasses) || 0) + (wasPresent ? 1 : 0);
        const nextHistory = [...(s.recentHistory || []), wasPresent ? 'P' : 'A'].slice(-8);
        return {
          ...s,
          totalClasses: nextTotal,
          attendedClasses: nextAttended,
          recentHistory: nextHistory,
        };
      })
    );
    const subj = subjects.find((s) => s.id === id);
    if (subj) {
      showToastMessage(
        `${subj.name}: logged ${wasPresent ? '+1 Attended' : '+1 Missed'}.`
      );
    }
  };

  const handleTargetChange = (newTarget) => {
    setProfile((prev) => ({ ...prev, targetPercentage: newTarget }));
    showToastMessage(`Minimum target updated to ${newTarget}%.`);
  };

  const handleResetDemo = () => {
    setSubjects(DEMO_SUBJECTS);
    setProfile(DEFAULT_PROFILE);
    showToastMessage('Demo student data restored.');
  };

  const handleClearAll = () => {
    setSubjects([]);
    showToastMessage('All subjects cleared.');
  };

  if (showLanding) {
    return (
      <LandingPage
        onGetStarted={handleEnterDashboard}
        onStartFresh={handleStartFresh}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        hasExistingData={subjects.length > 0}
      />
    );
  }

  return (
    <>
      <SidebarLayout
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onGoLanding={() => setShowLanding(true)}
        profile={profile}
        targetPercentage={profile.targetPercentage}
        onTargetChange={handleTargetChange}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        alertCount={portfolio.alerts.length}
        criticalCount={portfolio.summary.counts.critical}
        onResetDemo={handleResetDemo}
        onDownloadCsv={() => downloadCsvReport(profile, portfolio)}
        onDownloadHtml={() => downloadPrintableReport(profile, portfolio)}
      >
        {activeTab === 'dashboard' && (
          <DashboardView
            profile={profile}
            portfolio={portfolio}
            targetPercentage={profile.targetPercentage}
            onQuickLog={handleQuickLog}
            onNavigate={setActiveTab}
            onResetDemo={handleResetDemo}
          />
        )}

        {activeTab === 'attendance' && (
          <AttendanceManagerView
            subjects={portfolio.subjects}
            targetPercentage={profile.targetPercentage}
            onAddSubject={handleAddSubject}
            onUpdateSubject={handleUpdateSubject}
            onDeleteSubject={handleDeleteSubject}
            onQuickLog={handleQuickLog}
            onResetDemo={handleResetDemo}
          />
        )}

        {activeTab === 'predictor' && (
          <RiskPredictorView
            portfolio={portfolio}
            targetPercentage={profile.targetPercentage}
            onNavigate={setActiveTab}
            onResetDemo={handleResetDemo}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView
            portfolio={portfolio}
            targetPercentage={profile.targetPercentage}
            onNavigate={setActiveTab}
            onResetDemo={handleResetDemo}
          />
        )}

        {activeTab === 'alerts' && (
          <AlertsView
            portfolio={portfolio}
            targetPercentage={profile.targetPercentage}
            onNavigate={setActiveTab}
            onResetDemo={handleResetDemo}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            profile={profile}
            onSaveProfile={(nextProfile) => {
              setProfile(nextProfile);
              showToastMessage('Student profile saved.');
            }}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            onResetDemo={handleResetDemo}
            onClearAll={handleClearAll}
            onDownloadCsv={() => downloadCsvReport(profile, portfolio)}
            onDownloadHtml={() => downloadPrintableReport(profile, portfolio)}
          />
        )}
      </SidebarLayout>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-[#0F172A] dark:bg-violet-600 text-white text-xs sm:text-sm font-semibold shadow-xl border border-violet-400/30 animate-fade-in">
          {toast}
        </div>
      )}
    </>
  );
}
