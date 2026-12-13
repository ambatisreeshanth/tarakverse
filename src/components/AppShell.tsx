import { useEffect, useState, type ReactNode } from 'react';
import { Flame } from 'lucide-react';
import type { ViewId } from '../data/tarakverseData';

interface AppShellProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  children: ReactNode;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'filmography', label: 'Filmography' },
  { id: 'fan-wall', label: 'Fan Wall' },
  { id: 'release-tracker', label: 'Release Tracker' },
];

const STORAGE_GLOBAL_HYPED_KEY = 'tarakverse_global_hyped_v1';

export function AppShell({ activeView, onNavigate, children }: AppShellProps) {
  const [hyped, setHyped] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_GLOBAL_HYPED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GLOBAL_HYPED_KEY, String(hyped));
    } catch {
      // Ignore storage errors
    }
  }, [hyped]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Shared App Shell Header */}
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin h-16 md:h-20 flex items-center justify-between gap-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate('filmography')}
            className="inline-flex items-center gap-gutter-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-lg"
          >
            <span className="font-headline text-headline-sm text-light-on-surface tracking-tight">
              TARAKVERSE
            </span>
            <span
              role="status"
              className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md whitespace-nowrap shrink-0"
            >
              JR. NTR
            </span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-gutter-xs p-1.5 rounded-full bg-light-surface-container"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={`px-5 py-2 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-high'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            aria-pressed={hyped}
            onClick={() => setHyped((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-gutter-sm px-4 md:px-gutter-lg py-2 md:py-2.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary cursor-pointer ${
              hyped
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-secondary text-light-on-secondary'
            }`}
          >
            <Flame className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="hidden sm:inline">
              {hyped ? 'Hyped!' : 'Drop a Hype'}
            </span>
            <span className="font-mono text-mono-sm tabular-nums">
              {hyped ? '99.5K' : '99.4K'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-section">
        {/* Mobile Navigation Strip (non-sticky so sticky chrome stays <= 15% of viewport) */}
        <nav
          aria-label="Mobile navigation"
          className="flex md:hidden items-center gap-gutter-xs p-1.5 rounded-full bg-light-surface-container overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`flex-1 px-3 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {children}
      </main>

      {/* Shared App Shell Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-headline text-headline-sm text-light-on-surface">
              TARAKVERSE
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              · GEN Z FAN HUB
            </span>
          </div>
          <div className="flex items-center gap-gutter-lg">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  activeView === item.id
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
