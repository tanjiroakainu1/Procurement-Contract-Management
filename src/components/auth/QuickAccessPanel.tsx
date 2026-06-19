import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { roleLabels, roleAccounts } from '../../data';
import { useAuth } from '../../context/AuthContext';

interface QuickAccessPanelProps {
  onFillCredentials?: (email: string, password: string) => void;
}

export default function QuickAccessPanel({ onFillCredentials }: QuickAccessPanelProps) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [quickAccessOpen, setQuickAccessOpen] = useState(false);
  const [error, setError] = useState('');

  const handleQuickAccess = (account: (typeof roleAccounts)[0]) => {
    setError('');
    const result = login(account.email, account.password);
    if (result.success && result.user) {
      navigate(account.dashboardPath);
    } else {
      setError(result.error ?? 'Quick access login failed');
    }
  };

  const handleFill = (account: (typeof roleAccounts)[0]) => {
    if (onFillCredentials) {
      onFillCredentials(account.email, account.password);
      setQuickAccessOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/login', { state: { email: account.email, password: account.password } });
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl ring-1 ring-white/10">
      <button
        type="button"
        onClick={() => setQuickAccessOpen((o) => !o)}
        className="flex w-full items-center justify-between px-5 py-4 text-left lg:cursor-default"
      >
        <div>
          <h2 className="text-base font-bold text-white sm:text-lg">Quick Access</h2>
          <p className="text-xs text-slate-400 sm:text-sm">One-click login to any role</p>
        </div>
        <svg
          className={`h-5 w-5 text-slate-400 transition-transform lg:hidden ${quickAccessOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {error && (
        <div className="mx-5 mb-3 rounded-lg border border-red-300/50 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          {error}
        </div>
      )}

      <div className={`space-y-3 px-5 pb-5 ${quickAccessOpen ? 'block' : 'hidden lg:block'}`}>
        {roleAccounts.map((account) => (
          <div
            key={account.role}
            className={`rounded-xl border-2 ${account.borderColor} ${account.bgColor} p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg`}
          >
            <div className="mb-3">
              <p className="font-bold text-slate-900">{roleLabels[account.role]}</p>
              <p className="text-xs text-slate-600">{account.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{account.description}</p>
              <div className="mt-2 break-all rounded-lg bg-white/70 px-2.5 py-2 text-[11px] font-mono text-slate-700 sm:text-xs">
                {account.email} · {account.password}
              </div>
            </div>
            <div className="flex flex-col gap-2 xs:flex-row">
              <button
                type="button"
                onClick={() => handleQuickAccess(account)}
                className={`btn-role-primary ${account.buttonColor} ${account.hoverColor}`}
              >
                Go to Dashboard
              </button>
              <button
                type="button"
                onClick={() => handleFill(account)}
                className="btn-role-secondary"
              >
                Fill Form
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
