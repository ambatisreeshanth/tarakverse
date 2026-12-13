import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { FanWallView } from './components/FanWallView';
import { FilmographyView } from './components/FilmographyView';
import { ReleaseTrackerView } from './components/ReleaseTrackerView';
import type { ViewId } from './data/tarakverseData';

const VIEW_TITLES: Record<ViewId, string> = {
  filmography: 'Filmography Archive — Tarakverse',
  'fan-wall': 'Fan Wall & Edits — Tarakverse',
  'release-tracker': 'Release Tracker — Tarakverse',
};

function getInitialView(): ViewId {
  const hash = window.location.hash.replace('#', '') as ViewId;
  if (hash === 'fan-wall' || hash === 'release-tracker') return hash;
  return 'filmography';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);

  useEffect(() => {
    document.title = VIEW_TITLES[activeView];
  }, [activeView]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(getInitialView());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: ViewId) => {
    setActiveView(view);
    window.history.replaceState(null, '', `#${view}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppShell activeView={activeView} onNavigate={handleNavigate}>
      {activeView === 'filmography' && (
        <FilmographyView onNavigate={handleNavigate} />
      )}
      {activeView === 'fan-wall' && <FanWallView />}
      {activeView === 'release-tracker' && <ReleaseTrackerView />}
    </AppShell>
  );
}
