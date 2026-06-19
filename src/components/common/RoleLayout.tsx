import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import RoleSidebar from './RoleSidebar';
import { useAuth } from '../../context/AuthContext';
import { roleLabels } from '../../data';
import type { NavItem } from '../../types';

interface RoleLayoutProps {
  navItems: NavItem[];
  roleColor: string;
}

export default function RoleLayout({ navItems, roleColor }: RoleLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleSidebar = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setDesktopCollapsed((prev) => !prev);
    } else {
      setMobileOpen((prev) => !prev);
    }
  };

  const currentPage = navItems.find((item) => item.path === location.pathname);

  return (
    <div className="flex min-h-screen bg-mesh-gradient bg-slate-50">
      <RoleSidebar
        navItems={navItems}
        roleColor={roleColor}
        mobileOpen={mobileOpen}
        desktopCollapsed={desktopCollapsed}
        onClose={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass-header sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 px-3 safe-top sm:h-16 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleSidebar}
              className="btn-ghost shrink-0 p-2.5"
              aria-label="Toggle sidebar menu"
              aria-expanded={mobileOpen || !desktopCollapsed}
            >
              <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="min-w-0 lg:hidden">
              <p className="truncate text-sm font-bold text-slate-900">
                {currentPage?.label ?? 'PCMS'}
              </p>
              <p className="truncate text-xs text-slate-500">
                {user ? roleLabels[user.role] : ''}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 md:flex">
              <div className={`h-2 w-2 rounded-full ${roleColor}`} />
              <span className="max-w-[140px] truncate text-sm font-medium text-slate-700 lg:max-w-[200px]">
                {user?.name}
              </span>
            </div>
            <button type="button" onClick={handleLogout} className="btn-secondary btn-sm">
              Logout
            </button>
          </div>
        </header>

        <main className="relative flex-1 overflow-x-hidden px-3 py-4 safe-bottom sm:px-5 sm:py-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-40" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
