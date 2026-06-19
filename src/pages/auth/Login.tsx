import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth, getDashboardPath } from '../../context/AuthContext';
import AlertMessage from '../../components/common/AlertMessage';
import AuthLayout from '../../components/auth/AuthLayout';
import QuickAccessPanel from '../../components/auth/QuickAccessPanel';
import AuthRedirectLink from '../../components/auth/AuthRedirectLink';

export default function Login() {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(getDashboardPath(user.role), { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  useEffect(() => {
    const state = location.state as { email?: string; password?: string } | null;
    if (state?.email) {
      setForm({ email: state.email, password: state.password ?? '' });
    }
  }, [location.state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = login(form.email, form.password);
    if (!result.success || !result.user) {
      setError(result.error ?? 'Login failed');
      return;
    }
    navigate(getDashboardPath(result.user.role));
  };

  return (
    <AuthLayout sidebar={<QuickAccessPanel onFillCredentials={(email, password) => setForm({ email, password })} />}>
      <div className="auth-card">
        {error && <AlertMessage type="error" message={error} onClose={() => setError('')} />}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Welcome back</h2>
            <p className="mt-1 text-sm text-slate-500">Sign in with your credentials</p>
          </div>

          <div>
            <label className="label" htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              className="input-field"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="admin@system.com"
              required
              autoComplete="email"
            />
          </div>

          <div>
            <label className="label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              className="input-field"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter your password"
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn-primary btn-lg w-full">
            Sign In
          </button>
        </form>

        <AuthRedirectLink
          message="Don't have an account?"
          linkText="Go to Registration"
          to="/register"
        />
      </div>
    </AuthLayout>
  );
}
