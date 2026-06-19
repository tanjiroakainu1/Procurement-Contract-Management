import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { roleLabels } from '../../data';
import DeveloperCredit from './DeveloperCredit';
import { getNavIcon } from './navIcons';
import type { NavItem } from '../../types';

interface RoleSidebarProps {
  navItems: NavItem[];
  roleColor: string;
  mobileOpen: boolean;
  desktopCollapsed: boolean;
  onClose: () => void;
}

export default function RoleSidebar({
  navItems,
  roleColor,
  mobileOpen,
  desktopCollapsed,
  onClose,
}: RoleSidebarProps) {
  const { user } = useAuth();
  const location = useLocation();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-md transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(85vw,18rem)] flex-col border-r border-slate-200/60 bg-gradient-to-b from-white via-white to-slate-50/80 shadow-2xl transition-transform duration-300 ease-out safe-top safe-bottom lg:static lg:z-auto lg:w-64 lg:shrink-0 lg:shadow-none ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 ${desktopCollapsed ? 'lg:hidden' : 'lg:flex'}`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100/80 bg-white/50 px-4 backdrop-blur-sm">
          <div className="flex min-w-0 items-center gap-3">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${roleColor} text-sm font-bold text-white shadow-md shadow-black/10`}>
              PC
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight text-slate-900">PCMS</p>
              <p className="truncate text-xs font-medium text-slate-500">{user ? roleLabels[user.role] : ''}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost p-2 lg:hidden"
            aria-label="Close sidebar"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 py-4">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Navigation
          </p>
          <ul className="space-y-1">
            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <li
                  key={item.id}
                  className="animate-slide-in-left"
                  style={{ animationDelay: `${index * 30}ms`, animationFillMode: 'both' }}
                >
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`sidebar-link ${
                      isActive
                        ? `sidebar-link-active ${roleColor} text-white`
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-white/90" />
                    )}
                    <span className={isActive ? 'text-white' : 'text-slate-400'}>
                      {getNavIcon(item.id)}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 space-y-3 border-t border-slate-100 bg-gradient-to-t from-slate-50 to-white p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-slate-200/60">
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${roleColor} text-xs font-bold text-white shadow-sm`}>
              {user?.name?.charAt(0) ?? 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">{user?.name}</p>
              <p className="truncate text-xs text-slate-500">{user?.email}</p>
            </div>
          </div>
          <DeveloperCredit variant="sidebar" />
        </div>
      </aside>
    </>
  );
}
