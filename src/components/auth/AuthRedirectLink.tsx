import { Link } from 'react-router-dom';

interface AuthRedirectLinkProps {
  message: string;
  linkText: string;
  to: '/login' | '/register';
}

export default function AuthRedirectLink({ message, linkText, to }: AuthRedirectLinkProps) {
  return (
    <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
      <p className="text-center text-sm text-slate-500">{message}</p>
      <Link to={to} className="btn-secondary w-full py-3 text-center text-sm font-semibold">
        {linkText}
      </Link>
    </div>
  );
}
