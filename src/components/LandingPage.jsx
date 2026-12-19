import React from 'react';
import {
  ArrowRight,
  BellRing,
  BrainCircuit,
  CalendarCheck2,
  Calculator,
  CheckCircle2,
  LineChart,
  Moon,
  ShieldAlert,
  Sparkles,
  Sun,
  TrendingUp,
} from 'lucide-react';

export default function LandingPage({
  onGetStarted,
  onStartFresh,
  darkMode,
  onToggleDarkMode,
  hasExistingData,
}) {
  const features = [
    {
      icon: CalendarCheck2,
      title: 'Effortless Attendance Tracking',
      description:
        'Add your semester subjects, log classes as Attended or Missed in one click, and automatically persist every update in your browser.',
      accent: 'from-violet-500 to-purple-400',
    },
    {
      icon: BrainCircuit,
      title: 'AI-Assisted Risk Prediction',
      description:
        'Combines exact mathematical forecasting with a transparent trend & logistic risk scorer to categorize subjects into Safe, Warning, or Critical.',
      accent: 'from-indigo-500 to-violet-400',
    },
    {
      icon: BellRing,
      title: 'Smart Priority Alerts',
      description:
        'Receive instant, color-coded warnings before a single missed lecture pushes you below the minimum 75% attendance requirement.',
      accent: 'from-amber-500 to-orange-400',
    },
    {
      icon: Calculator,
      title: 'Exact Recovery & Skip Buffer',
      description:
        'Know the exact number of consecutive classes needed to recover—or how many you can safely miss without dropping below your target.',
      accent: 'from-emerald-500 to-teal-400',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B19] dark:text-slate-100 transition-colors duration-300">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#0B1124]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#8B5CF6] flex items-center justify-center shadow-md shadow-violet-500/20">
              <Sparkles className="w-5 h-5 text-violet-200" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-[#0F172A] dark:text-white">
                Attend<span className="text-violet-600 dark:text-violet-400">AI</span>
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
              Features
            </a>
            <a href="#methodology" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
              Math &amp; AI Logic
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Toggle dark or light mode"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-violet-400 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] dark:bg-violet-600 dark:hover:bg-violet-500 text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
            >
              <span>{hasExistingData ? 'Open Dashboard' : 'Get Started'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#070B19] via-[#0F172A] to-[#1E1B4B] text-white">
        {/* Decorative light purple ambient glows */}
        <div className="pointer-events-none absolute -top-28 -right-28 w-96 h-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-violet-300" />
              Smart Academic Attendance Platform
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Attend<span className="text-violet-300">AI</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-violet-200">
                Stay Present. Stay Ahead.
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Monitor your college attendance in real time, forecast shortage risks before exam eligibility is threatened, and discover the exact number of upcoming classes you need to attend—or can safely skip—to stay above your target threshold.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-semibold text-sm sm:text-base shadow-lg shadow-violet-600/30 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onStartFresh}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-medium text-sm sm:text-base transition-all cursor-pointer"
              >
                Start with Empty Subjects
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Client-Side &amp; Instant</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Exact Recovery Formulas</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>No Paid APIs Required</span>
              </div>
            </div>
          </div>

          {/* Interactive Hero Preview Card */}
          <div className="lg:col-span-5 animate-fade-in">
            <div className="rounded-2xl bg-[#111936]/90 border border-violet-400/20 p-6 shadow-2xl backdrop-blur-md space-y-5">
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-violet-300 font-semibold">
                    Live Risk Snapshot
                  </p>
                  <h2 className="text-lg font-bold text-white mt-0.5">
                    B.Tech AI &amp; Data Science
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-200 border border-violet-400/30">
                  Target: 75%
                </span>
              </div>

              <div className="space-y-3.5">
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-emerald-500/25 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">Data Structures &amp; Algo</div>
                    <div className="text-xs text-emerald-300 mt-0.5">Can miss up to 6 classes safely</div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold text-emerald-400 tabular-nums">88.2%</div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium">
                      Safe
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-orange-500/30 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">Computer Networks</div>
                    <div className="text-xs text-orange-300 mt-0.5">Next miss drops rate to 74.2%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold text-orange-400 tabular-nums">76.7%</div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 font-medium">
                      Warning
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-rose-500/35 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">Machine Learning</div>
                    <div className="text-xs text-rose-300 mt-0.5">Attend next 12 classes to reach 75%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-bold text-rose-400 tabular-nums">65.6%</div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-medium">
                      Critical
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-violet-300" />
                  Dynamic recovery calculator
                </span>
                <span className="text-violet-300 font-medium">Instant updates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
            Core Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white">
            Built for Students Who Plan Ahead
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Simple enough to check between lectures, smart enough to prevent end-of-semester attendance shortages.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center text-white mb-5 shadow-md`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0F172A] dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Math vs AI Transparency Section */}
      <section id="methodology" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-8 lg:p-10 shadow-sm">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-[#0F172A] dark:text-violet-300">
                <LineChart className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                Scientific Transparency
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white">
                Real Math + Transparent Risk Modeling
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                AttendAI never fabricates fake predictions. Every recovery count and skip buffer is computed using exact algebra, while our client-side algorithmic risk scorer evaluates margin, recent absence streaks, and attendance momentum.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#16203B] border border-slate-200/80 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-white">
                  <Calculator className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  Mathematical Forecast
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Exact recovery formula:
                </p>
                <code className="block text-[11px] font-mono bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-violet-700 dark:text-violet-300">
                  ceil((T×N - 100×A) / (100 - T))
                </code>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#16203B] border border-slate-200/80 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-white">
                  <ShieldAlert className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  Algorithmic Risk Score
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Client-side logistic scoring using threshold margin, trailing misses, and 5-session velocity—clearly distinguished from cloud-trained ML models.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            <strong className="text-[#0F172A] dark:text-white">AttendAI</strong> — Smart Attendance Risk Predictor
          </span>
          <span>B.Tech Artificial Intelligence &amp; Data Science Project</span>
        </div>
      </footer>
    </div>
  );
}
