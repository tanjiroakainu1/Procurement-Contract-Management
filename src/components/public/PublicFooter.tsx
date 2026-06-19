import { Link } from 'react-router-dom';
import DeveloperCredit from '../common/DeveloperCredit';

export default function PublicFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white safe-bottom">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <DeveloperCredit variant="footer" />
        </div>

        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-ocean-500 text-xs font-bold text-white">
              PC
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">PCMS</p>
              <p className="text-xs text-slate-500">Procurement Contract Management System</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <a href="#how-it-works" className="text-slate-500 transition hover:text-primary-600">
              How It Works
            </a>
            <a href="#workflow" className="text-slate-500 transition hover:text-primary-600">
              Workflow
            </a>
            <a href="#roles" className="text-slate-500 transition hover:text-primary-600">
              Roles
            </a>
            <Link to="/login" className="text-slate-500 transition hover:text-primary-600">
              Sign In
            </Link>
            <Link to="/register" className="font-semibold text-primary-600 transition hover:text-primary-700">
              Register
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center">
          <DeveloperCredit variant="inline" className="text-center" />
          <p className="mt-2 text-xs text-slate-400">
            All procurement data stored locally in your browser.
          </p>
        </div>
      </div>
    </footer>
  );
}
