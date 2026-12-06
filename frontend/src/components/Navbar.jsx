import { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  UploadCloud,
  BarChart3,
  Users,
  Globe,
  Menu,
  LogOut,
} from 'lucide-react';
import { clearAuthToken } from '../api/client';
import { ThemeToggle } from './ui/ThemeToggle';
import { Drawer } from './ui/Drawer';

const NAV_GROUPS = [
  {
    title: 'Workspace',
    items: [
      { path: '/studio', label: 'Overview', icon: LayoutDashboard, exact: true },
      { path: '/studio/jobs', label: 'Jobs', icon: Briefcase },
      { path: '/studio/upload', label: 'Upload', icon: UploadCloud },
      { path: '/studio/candidates', label: 'Candidates', icon: Users },
      { path: '/studio/analytics', label: 'Analytics', icon: BarChart3 },
    ],
  },
];

export default function Navbar({ activeTab: _activeTab, setActiveTab: _setActiveTab }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    clearAuthToken();
    navigate('/login', { replace: true });
  };

  const isItemActive = (item) => {
    if (item.exact) {
      return location.pathname === '/studio' || location.pathname === '/studio/';
    }
    return location.pathname.startsWith(item.path);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-surface-container-low border-b border-outline-variant/50 sticky top-0 z-30">
        <NavLink to="/studio" className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-[8px] bg-primary text-on-primary font-semibold text-[14px] flex items-center justify-center">
            S
          </span>
          <span className="text-[17px] font-semibold text-ink tracking-tight">SmartATS</span>
          <span className="text-[13px] text-ink-muted">Studio</span>
        </NavLink>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="p-2 rounded-full text-ink-muted hover:text-ink hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <Drawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="SmartATS Studio"
        side="left"
      >
        <div className="flex flex-col justify-between h-full space-y-6">
          <div className="space-y-6">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1.5">
                <div className="px-4 text-[12px] font-medium text-ink-muted">
                  {group.title}
                </div>
                <nav className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = isItemActive(item);
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-[10px] text-[14px] transition-colors ${
                          active
                            ? 'bg-primary-container text-on-primary-container font-semibold'
                            : 'text-ink-muted hover:text-ink hover:bg-surface-container font-medium'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-primary' : ''}`} strokeWidth={active ? 2 : 1.75} />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-outline-variant/50 space-y-1">
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] text-ink-muted hover:text-ink hover:bg-surface-container-high transition-colors font-medium"
            >
              <Globe className="w-4 h-4" strokeWidth={1.75} />
              <span>Public Website</span>
            </NavLink>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleLogout();
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] text-ink-muted hover:text-ink hover:bg-surface-container-high transition-colors font-medium cursor-pointer text-left"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.75} />
              <span>Sign out</span>
            </button>
            <div className="pt-1">
              <ThemeToggle showLabel={true} className="w-full justify-start px-4" />
            </div>
          </div>
        </div>
      </Drawer>

      {/* Desktop 240px Studio Sidebar */}
      <aside className="hidden md:flex flex-col justify-between w-[240px] shrink-0 min-h-screen bg-surface-container-low border-r border-outline-variant p-3.5 sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-6">
          {/* Logo / Brand Header */}
          <div className="px-3 pt-1.5 pb-1">
            <NavLink to="/studio" className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[10px] bg-primary text-on-primary font-semibold text-[15px] flex items-center justify-center select-none">
                S
              </span>
              <div className="flex flex-col">
                <span className="text-[17px] font-semibold text-ink leading-tight tracking-tight">
                  SmartATS
                </span>
                <span className="text-[12px] text-ink-muted leading-tight">Recruiter Studio</span>
              </div>
            </NavLink>
          </div>

          {/* Grouped Navigation Links */}
          <div className="space-y-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1.5">
                <div className="px-4 pb-0.5 text-[12px] font-medium text-ink-muted">
                  {group.title}
                </div>
                <nav className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = isItemActive(item);
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-[14px] transition-colors select-none ${
                          active
                            ? 'bg-primary-container text-on-primary-container font-semibold'
                            : 'text-ink-muted hover:text-ink hover:bg-surface-container font-medium'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-primary' : ''}`} strokeWidth={active ? 2 : 1.75} />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
        </div>

        {/* Footer: Public Site, Sign out & Theme Toggle */}
        <div className="pt-3 border-t border-outline-variant space-y-1">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] text-ink-muted hover:text-ink hover:bg-surface-container-high transition-colors font-medium"
          >
            <Globe className="w-4 h-4" strokeWidth={1.75} />
            <span>Public Website</span>
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] text-ink-muted hover:text-ink hover:bg-surface-container-high transition-colors font-medium cursor-pointer text-left"
            title="Log out from SmartATS Studio"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.75} />
            <span>Sign out</span>
          </button>

          <div className="pt-0.5">
            <ThemeToggle showLabel={true} className="w-full justify-start px-4" />
          </div>
        </div>
      </aside>
    </>
  );
}
