import { useState, useEffect, Suspense } from 'react';
import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { Search, UploadCloud, GitCompare } from 'lucide-react';
import Navbar from '../components/Navbar';
import { CommandPalette } from '../components/CommandPalette';
import { Button } from '../components/ui/Button';
import { Kbd } from '../components/ui/Kbd';
import { ErrorBoundary } from './ErrorBoundary';
import { RouteSkeleton } from './RouteSkeleton';
import { useKitStylesheetScope } from '../utils/kitScope';

const ROUTE_TITLES = {
  '/studio': 'Overview',
  '/studio/': 'Overview',
  '/studio/jobs': 'Jobs',
  '/studio/upload': 'Upload',
  '/studio/candidates': 'Candidates',
  '/studio/leaderboard': 'Leaderboard',
  '/studio/review': 'Pipeline',
  '/studio/compare': 'Compare',
  '/studio/analytics': 'Analytics',
};

export default function StudioLayout() {
  useKitStylesheetScope(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Listen for unauthorized 401 events and redirect to login
  useEffect(() => {
    const handleUnauthorized = () => {
      navigate('/login', { state: { from: location }, replace: true });
    };
    window.addEventListener('smartats:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('smartats:unauthorized', handleUnauthorized);
    };
  }, [navigate, location]);

  // Derive breadcrumb title
  const currentPath = location.pathname.replace(/\/$/, '');
  const isLeaderboardPage = currentPath.startsWith('/studio/leaderboard');
  const isCandidateWorkspace = currentPath.startsWith('/studio/candidates');
  const isRecruitingWorkspace = isLeaderboardPage || isCandidateWorkspace;
  let pageTitle = ROUTE_TITLES[currentPath];
  if (!pageTitle) {
    if (currentPath.startsWith('/studio/jobs')) pageTitle = 'Jobs';
    else if (currentPath.startsWith('/studio/upload')) pageTitle = 'Upload';
    else if (currentPath.startsWith('/studio/candidates')) pageTitle = 'Candidates';
    else if (currentPath.startsWith('/studio/leaderboard')) pageTitle = 'Leaderboard';
    else if (currentPath.startsWith('/studio/review')) pageTitle = 'Pipeline';
    else if (currentPath.startsWith('/studio/compare')) pageTitle = 'Compare';
    else if (currentPath.startsWith('/studio/analytics')) pageTitle = 'Analytics';
    else pageTitle = 'Studio';
  }

  // Contextual shortcut in top app bar without duplicating page header CTAs
  const renderPrimaryAction = () => {
    if (location.pathname.includes('/studio/jobs')) {
      return null;
    }
    if (location.pathname.includes('/studio/upload')) {
      return null;
    }
    if (location.pathname.includes('/studio/leaderboard') || location.pathname.includes('/studio/candidates')) {
      return (
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<GitCompare className="w-4 h-4" strokeWidth={1.75} />}
          onClick={() => navigate('/studio/compare')}
        >
          Compare<span className="hidden sm:inline">&nbsp;finalists</span>
        </Button>
      );
    }
    return (
      <Button
        variant="primary"
        size="sm"
        leftIcon={<UploadCloud className="w-4 h-4" strokeWidth={1.75} />}
        onClick={() => navigate('/studio/upload')}
      >
        Upload resumes
      </Button>
    );
  };

  return (
    <div className="min-h-screen bg-surface text-ink flex flex-col md:flex-row font-sans selection:bg-primary-container selection:text-on-primary-container">
      {/* 240px M3 Navigation Drawer */}
      <Navbar />

      {/* Main Studio View Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* M3 Top App Bar: shifts to container tone on scroll instead of shadow */}
        <header
          className={`h-16 border-b px-4 sm:px-8 flex items-center justify-between gap-2 sticky top-0 z-20 transition-colors motion-reduce:transition-none ${
            isScrolled
              ? 'bg-surface-container-lowest border-outline-variant shadow-[var(--shadow-sm)]'
              : 'bg-surface border-outline-variant'
          }`}
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[13px] text-ink-muted select-none min-w-0">
            <Link to="/studio" className="hover:text-ink transition-colors font-medium shrink-0">
              Studio
            </Link>
            <span className="text-ink-subtle shrink-0">/</span>
            <span className="text-ink font-semibold truncate">{pageTitle}</span>
          </div>

          {/* Right Actions: M3 Pill SearchBar + Contextual Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Search screens and actions"
              className="flex items-center justify-center gap-2.5 h-9 px-2.5 sm:px-4 rounded-full bg-surface-container-lowest hover:bg-surface-container-low border border-outline-variant text-[13px] text-ink-muted hover:text-ink shadow-[var(--shadow-sm)] transition-colors cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-primary"
              title="Search screens and actions (Ctrl+K)"
            >
              <Search className="w-4 h-4 text-ink-muted shrink-0" strokeWidth={1.75} />
              <span className="hidden sm:inline-flex items-center gap-2">
                <span>Search studio...</span>
                <Kbd>Ctrl K</Kbd>
              </span>
            </button>

            {renderPrimaryAction()}
          </div>
        </header>

        {/* Content Outlet */}
        <main
          className={`flex-1 w-full mx-auto px-6 sm:px-8 lg:px-12 ${
            isRecruitingWorkspace ? 'max-w-none py-6 xl:px-8' : 'max-w-6xl py-8'
          }`}
        >
          <ErrorBoundary>
            <Suspense fallback={<RouteSkeleton />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>

      {/* Command Palette */}
      <CommandPalette isOpen={commandPaletteOpen} onOpenChange={setCommandPaletteOpen} />
    </div>
  );
}
