import { useEffect, useState } from 'react';
import { CreateView } from './components/CreateView';
import { Footer } from './components/Footer';
import { HeroView } from './components/HeroView';
import { RadioDock } from './components/RadioDock';
import { SearchModal } from './components/SearchModal';
import { ShowcaseView } from './components/ShowcaseView';
import { Topbar } from './components/Topbar';
import type { ShowcaseItem, ViewId } from './data/siteConfig';

export function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const current = document.documentElement.getAttribute('data-theme');
    return current === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('uit4w-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, [theme]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (searchOpen) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (isTyping) return;

      if (e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [searchOpen]);

  const handleSelectSearchResult = (item: ShowcaseItem) => {
    setSelectedItemId(item.id);
    setActiveView('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Topbar
        activeView={activeView}
        onNavigate={setActiveView}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="app-main">
        {activeView === 'home' && <HeroView onNavigate={setActiveView} />}
        {activeView === 'explore' && (
          <ShowcaseView
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onNavigate={setActiveView}
          />
        )}
        {activeView === 'create' && <CreateView onNavigate={setActiveView} />}
      </main>

      <Footer onNavigate={setActiveView} />
      <RadioDock />
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />
    </div>
  );
}
