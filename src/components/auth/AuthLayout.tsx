import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import DeveloperCredit from '../common/DeveloperCredit';

interface AuthLayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

export default function AuthLayout({ children, sidebar }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] animate-float rounded-full bg-emerald-600/25 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] animate-float rounded-full bg-cyan-600/20 blur-3xl" style={{ animationDelay: '1.5s' }} />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/60 via-slate-950 to-slate-950" />
        <div className="absolute inset-0 bg-dot-pattern opacity-[0.07]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-6 safe-top safe-bottom sm:px-6 sm:py-10">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition hover:text-emerald-300"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>

        <header className="mb-8 animate-fade-in text-center sm:mb-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 via-primary-600 to-cyan-600 text-2xl font-bold text-white shadow-glow ring-4 ring-primary-500/20 sm:h-20 sm:w-20 sm:text-3xl">
            PC
          </div>
          <h1 className="bg-gradient-to-r from-emerald-200 via-cyan-100 to-sky-200 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-4xl">
            PCMS
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400 sm:text-base">
            Procurement Contract Management System
          </p>
        </header>

        <div className="grid animate-slide-up gap-6 lg:grid-cols-5 lg:gap-8">
          {sidebar && <div className="lg:col-span-2">{sidebar}</div>}
          <div className={sidebar ? 'lg:col-span-3' : 'lg:col-span-5 lg:mx-auto lg:max-w-xl lg:w-full'}>
            {children}
          </div>
        </div>

        <DeveloperCredit variant="auth" />
      </div>
    </div>
  );
}
