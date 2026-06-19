import { Link } from 'react-router-dom';
import PublicNavbar from '../../components/public/PublicNavbar';
import PublicFooter from '../../components/public/PublicFooter';
import DeveloperCredit from '../../components/common/DeveloperCredit';
import { roleAccounts, roleLabels, procurementFlow, systemFeatures, systemStats } from '../../data';

const roleToneMap = {
  'super-admin': {
    gradient: 'from-teal-500 to-cyan-600',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-700',
    badge: 'bg-teal-100 text-teal-800',
  },
  'procurement-manager': {
    gradient: 'from-cyan-500 to-sky-500',
    bg: 'bg-cyan-50',
    border: 'border-cyan-200',
    text: 'text-cyan-700',
    badge: 'bg-cyan-100 text-cyan-800',
  },
  'contract-officer': {
    gradient: 'from-emerald-500 to-primary-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-800',
  },
  supplier: {
    gradient: 'from-sky-500 to-ocean-500',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-700',
    badge: 'bg-sky-100 text-sky-800',
  },
} as const;

const featureIcons: Record<string, React.ReactNode> = {
  users: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  document: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  chart: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  currency: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  shield: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  bell: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-mesh-gradient">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-10 h-72 w-72 animate-float rounded-full bg-primary-400/20 blur-3xl" />
          <div className="absolute -right-20 bottom-10 h-80 w-80 animate-float rounded-full bg-ocean-400/15 blur-3xl" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-in text-center lg:text-left">
              <span className="landing-badge">Emerald Blue Edition</span>
              <h1 className="mt-5 text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Streamline procurement from{' '}
                <span className="bg-gradient-to-r from-primary-600 via-teal-600 to-ocean-600 bg-clip-text text-transparent">
                  request to contract
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
                PCMS connects four role-based portals into one seamless workflow — create requests, approve suppliers,
                draft contracts, and track compliance with live analytics in Philippine Peso (₱).
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 xs:flex-row lg:justify-start">
                <Link to="/register" className="btn-primary btn-lg w-full xs:w-auto">
                  Create Account
                </Link>
                <Link to="/login" className="btn-secondary btn-lg w-full xs:w-auto">
                  Sign In to Portal
                </Link>
              </div>
              <p className="mt-4 text-sm text-slate-500">
                Already have credentials? Use{' '}
                <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">
                  quick access
                </Link>{' '}
                on the login page.
              </p>
            </div>

            {/* Flow preview card */}
            <div className="animate-slide-up landing-preview">
              <div className="landing-preview-inner">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-900">Procurement Lifecycle</p>
                  <span className="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-700">Live Flow</span>
                </div>
                <div className="space-y-3">
                  {procurementFlow.slice(0, 4).map((step, i) => {
                    const tone = roleToneMap[step.role];
                    return (
                      <div key={step.step} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${tone.gradient} text-xs font-bold text-white`}>
                          {step.step}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-900">{step.title}</p>
                          <p className="mt-0.5 text-xs text-slate-500">{step.roleLabel}</p>
                        </div>
                        {i < 3 && (
                          <svg className="mt-1 h-4 w-4 shrink-0 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        )}
                      </div>
                    );
                  })}
                </div>
                <p className="mt-4 text-center text-xs text-slate-400">+ 3 more stages through reports & oversight</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-slate-200/80 sm:grid-cols-4">
          {systemStats.map((stat) => (
            <div key={stat.label} className="bg-white px-6 py-8 text-center">
              <p className="text-3xl font-extrabold tracking-tight text-primary-600 sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="landing-badge">System Overview</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How PCMS works
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every user signs in to a dedicated portal matched to their role. Data flows between portals as
              procurement moves from initial request through contract execution and reporting.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Sign In or Register',
                desc: 'Create an account or use demo credentials. Each role lands on its own dashboard with tailored navigation.',
                num: '01',
              },
              {
                title: 'Execute Your Role',
                desc: 'Managers create requests, officers draft contracts, suppliers submit quotations — each step updates shared data.',
                num: '02',
              },
              {
                title: 'Track & Report',
                desc: 'Monitor contract status, compliance, payments, and generate analytics reports with interactive charts.',
                num: '03',
              },
            ].map((item) => (
              <div key={item.num} className="landing-step-card">
                <span className="landing-step-num">{item.num}</span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow timeline */}
      <section id="workflow" className="scroll-mt-20 bg-slate-900 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="landing-badge-dark">End-to-End Flow</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Procurement workflow
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Seven connected stages from the first procurement request to system-wide oversight and reporting.
            </p>
          </div>

          <div className="relative mt-14">
            <div className="absolute left-4 top-0 hidden h-full w-0.5 bg-gradient-to-b from-primary-500 via-teal-500 to-ocean-500 lg:left-1/2 lg:block lg:-translate-x-px" />

            <div className="space-y-8 lg:space-y-12">
              {procurementFlow.map((step, index) => {
                const tone = roleToneMap[step.role];
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={step.step}
                    className={`relative flex flex-col gap-4 lg:flex-row lg:items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                  >
                    <div className={`lg:w-1/2 ${isEven ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                      <div className={`flow-timeline-card ${isEven ? 'lg:ml-auto' : ''}`}>
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone.badge}`}>
                          Step {step.step} · {step.roleLabel}
                        </span>
                        <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                      </div>
                    </div>

                    <div className="absolute left-4 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-slate-900 bg-gradient-to-br from-primary-400 to-ocean-500 lg:left-1/2 lg:block" />

                    <div className="hidden lg:block lg:w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Role portals */}
      <section id="roles" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="landing-badge">Four Portals</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Role-based access
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Each role has a dedicated sidebar, dashboard with analytics, and modules scoped to their responsibilities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {roleAccounts.map((account) => {
              const tone = roleToneMap[account.role];
              return (
                <div
                  key={account.role}
                  className={`role-portal-card border ${tone.border} ${tone.bg}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tone.gradient} text-white shadow-sm`}>
                      <span className="text-lg font-bold">{account.role.charAt(0).toUpperCase()}</span>
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone.badge}`}>
                      Portal
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{roleLabels[account.role]}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-600">{account.name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{account.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {getRoleModules(account.role).map((mod) => (
                      <li key={mod} className="flex items-center gap-2 text-sm text-slate-600">
                        <svg className={`h-4 w-4 shrink-0 ${tone.text}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {mod}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/login"
                    state={{ email: account.email, password: account.password }}
                    className={`btn-portal bg-gradient-to-r ${tone.gradient}`}
                  >
                    Enter as {roleLabels[account.role]}
                    <span>→</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="landing-badge">Built for Teams</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything in one system
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Modern UI, responsive design, persisted data, and rich dashboards — all aligned to the Emerald Blue theme.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {systemFeatures.map((feature) => (
              <div key={feature.title} className="feature-card">
                <div className="feature-icon">{featureIcons[feature.icon]}</div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer */}
      <DeveloperCredit variant="hero" />

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="landing-cta">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to explore PCMS?</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-emerald-100/90 sm:text-base">
              Sign in with demo credentials or register a new account. Your data persists locally so you can pick up
              where you left off.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 xs:flex-row">
              <Link to="/login" className="btn-cta-light">
                Sign In Now
              </Link>
              <Link to="/register" className="btn-cta-glass">
                Register Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

function getRoleModules(role: string): string[] {
  const modules: Record<string, string[]> = {
    'super-admin': ['User & Role Management', 'System Settings', 'All Contracts', 'Reports & Backup'],
    'procurement-manager': ['Create Requests', 'Approve Suppliers', 'Manage Contracts', 'Procurement Reports'],
    'contract-officer': ['Draft Contracts', 'Upload Documents', 'Renewals & Amendments', 'Compliance Monitoring'],
    supplier: ['Submit Quotation', 'View Contracts', 'Upload Documents', 'Payments & Notifications'],
  };
  return modules[role] ?? [];
}
