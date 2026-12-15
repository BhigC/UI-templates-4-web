import { useState } from 'react';
import { Bell, Menu, Moon, Search, Sun, Users, X } from 'lucide-react';
import { siteConfig, type ViewId } from '../data/siteConfig';
import { BrandEmblem } from './Icons';

interface TopbarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

export function Topbar({
  activeView,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenSearch,
}: TopbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (view?: ViewId, href?: string) => {
    setDrawerOpen(false);
    if (view) {
      onNavigate(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (href) {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar__pill">
          <button
            type="button"
            className="topbar__brand"
            onClick={() => handleNavClick('home')}
            aria-label={`${siteConfig.brandName} Home`}
          >
            <BrandEmblem size={22} />
            <span>{siteConfig.brandName}</span>
          </button>

          <span className="topbar__divider" aria-hidden="true" />

          <nav className="topbar__nav" aria-label="Primary">
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.view !== undefined &&
                item.view === activeView &&
                !(item.id === 'docs' && activeView === 'create') &&
                !(item.id === 'showcase' && activeView === 'explore');

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`topbar__link ${isActive ? 'topbar__link--active' : ''}`}
                  onClick={() => handleNavClick(item.view, item.href)}
                >
                  <span>{item.label}</span>
                  {item.badge && <span className="topbar__chip">{item.badge}</span>}
                </button>
              );
            })}
          </nav>

          <div className="topbar__spacer" />

          <button
            type="button"
            className="topbar__search"
            onClick={onOpenSearch}
            aria-label="Search templates"
          >
            <Search size={14} strokeWidth={2} />
            <span className="topbar__search-text">Search templates</span>
            <kbd className="keycap">/</kbd>
          </button>

          <div className="topbar__actions">
            <button
              type="button"
              className="icon-pill"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              className="icon-pill"
              onClick={() => handleNavClick('explore')}
              aria-label="Community activity"
              title="Community"
            >
              <Users size={15} />
              <span className="icon-pill__badge">{siteConfig.communityCount}</span>
            </button>

            <button
              type="button"
              className="icon-pill"
              onClick={() => handleNavClick('create')}
              aria-label="Notifications"
              title="Updates"
            >
              <Bell size={15} />
              <span className="icon-pill__badge">{siteConfig.notificationsCount}</span>
            </button>

            <button
              type="button"
              className="topbar__cta"
              onClick={() => handleNavClick('create')}
            >
              {siteConfig.primaryCtaLabel}
            </button>

            <button
              type="button"
              className="icon-pill topbar__menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={() => setDrawerOpen(false)}
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-panel__head">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                <BrandEmblem size={20} />
                {siteConfig.brandName}
              </span>
              <button
                type="button"
                className="icon-pill"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
              >
                <X size={15} />
              </button>
            </div>

            <div className="drawer-panel__links">
              <button
                type="button"
                className={`drawer-panel__link ${activeView === 'home' ? 'drawer-panel__link--active' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                <span>Home</span>
              </button>
              {siteConfig.navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`drawer-panel__link ${item.view === activeView ? 'drawer-panel__link--active' : ''}`}
                  onClick={() => handleNavClick(item.view, item.href)}
                >
                  <span>{item.label}</span>
                  {item.badge && <span className="topbar__chip">{item.badge}</span>}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn--cta btn--md"
              onClick={() => handleNavClick('create')}
            >
              {siteConfig.primaryCtaLabel}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
