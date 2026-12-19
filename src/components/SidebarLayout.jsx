import React, { useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  BrainCircuit,
  Download,
  Home,
  LayoutDashboard,
  Menu,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  UserCircle2,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'attendance', label: 'Attendance Manager', icon: BookOpen },
  { id: 'predictor', label: 'AI Risk Predictor', icon: BrainCircuit },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'alerts', label: 'Smart Alerts', icon: Bell },
  { id: 'profile', label: 'Profile & Settings', icon: UserCircle2 },
];

export default function SidebarLayout({
  activeTab,
  onSelectTab,
  onGoLanding,
  profile,
  targetPercentage,
  onTargetChange,
  darkMode,
  onToggleDarkMode,
  alertCount,
  criticalCount,
  onResetDemo,
  onDownloadCsv,
  onDownloadHtml,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);

  const activeItem = NAV_ITEMS.find((i) => i.id === activeTab) || NAV_ITEMS[0];

  const handleNavClick = (id) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#090F24] text-slate-200 border-r border-slate-800/80">
      {/* Brand */}
      <div className="p-5 flex items-center justify-between border-b border-slate-800/80">
        <button
          type="button"
          onClick={onGoLanding}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-600/25">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-display font-extrabold text-lg text-white leading-none">
              Attend<span className="text-violet-300">AI</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">Stay Present. Stay Ahead.</div>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Student Mini Badge */}
      <div className="px-4 pt-4">
        <div className="p-3.5 rounded-2xl bg-[#111A38] border border-violet-500/20">
          <div className="text-xs font-semibold text-violet-300 truncate">{profile.name}</div>
          <div className="text-[11px] text-slate-400 truncate mt-0.5">{profile.department}</div>
          <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-slate-800 text-[11px]">
            <span className="text-slate-400">{profile.semester}</span>
            <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-200 font-semibold">
              Min {targetPercentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/25'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.id === 'alerts' && alertCount > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                    criticalCount > 0
                      ? 'bg-rose-500 text-white'
                      : isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-violet-500/25 text-violet-200'
                  }`}
                >
                  {alertCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-slate-800/80 space-y-2">
        <button
          type="button"
          onClick={onResetDemo}
          className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-violet-300" />
          Reset Demo Data
        </button>
        <button
          type="button"
          onClick={onGoLanding}
          className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <Home className="w-4 h-4 text-slate-400" />
          Back to Landing Page
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 dark:bg-[#070B19] dark:text-slate-100 transition-colors duration-300">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/85 dark:bg-[#0B1124]/85 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-base sm:text-lg text-[#0F172A] dark:text-white truncate">
                {activeItem.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Target Requirement Quick Selector */}
            <label className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/25 text-xs font-semibold text-violet-800 dark:text-violet-200">
              <span className="hidden sm:inline">Min Req:</span>
              <span className="sm:hidden">Min:</span>
              <select
                value={targetPercentage}
                onChange={(e) => onTargetChange(Number(e.target.value))}
                className="bg-transparent font-bold text-violet-700 dark:text-violet-300 focus:outline-none cursor-pointer"
                aria-label="Minimum required attendance percentage"
              >
                {Array.from(new Set([60, 65, 70, 75, 80, 85, 90, targetPercentage]))
                  .sort((a, b) => a - b)
                  .map((val) => (
                    <option key={val} value={val} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                      {val}%
                    </option>
                  ))}
              </select>
            </label>

            {/* Download Report Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setDownloadMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-violet-400 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                <span className="hidden md:inline">Export Report</span>
              </button>

              {downloadMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setDownloadMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 shadow-xl z-20 py-1.5 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setDownloadMenuOpen(false);
                        onDownloadCsv();
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-violet-50 dark:hover:bg-violet-500/10 font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Download CSV (.csv)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDownloadMenuOpen(false);
                        onDownloadHtml();
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-violet-50 dark:hover:bg-violet-500/10 font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Download Report (.html)
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Alerts Shortcut */}
            <button
              type="button"
              onClick={() => onSelectTab('alerts')}
              aria-label="Open smart alerts"
              className="relative p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-violet-400 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {criticalCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {criticalCount}
                </span>
              )}
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Toggle dark or light mode"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-violet-400 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
