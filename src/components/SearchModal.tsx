import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { siteConfig, type ShowcaseItem } from '../data/siteConfig';
import { PixelMagnifier } from './Icons';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectResult: (item: ShowcaseItem) => void;
}

export function SearchModal({ open, onClose, onSelectResult }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return siteConfig.showcaseItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q) ||
        item.blurb.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown' && results.length > 0) {
        e.preventDefault();
        setActiveIndex((idx) => (idx + 1) % results.length);
      } else if (e.key === 'ArrowUp' && results.length > 0) {
        e.preventDefault();
        setActiveIndex((idx) => (idx - 1 + results.length) % results.length);
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        onSelectResult(results[activeIndex]);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, results, activeIndex, onClose, onSelectResult]);

  if (!open) return null;

  return (
    <div
      className="modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-label="Search templates and creators"
      onClick={onClose}
    >
      <div className="search-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="search-dialog__input-row">
          <Search size={17} color="var(--mu)" />
          <input
            ref={inputRef}
            className="search-dialog__input"
            type="text"
            placeholder="Search templates and creators"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="keycap" onClick={onClose} aria-label="Close search">
            esc
          </button>
        </div>

        <div className="search-dialog__body">
          {!query.trim() ? (
            <div className="search-dialog__empty">
              <PixelMagnifier />
              <p className="search-dialog__empty-title">Search every template and creator</p>
              <p className="search-dialog__empty-sub">
                Type a title, a category, or a creator&apos;s @handle.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="search-dialog__empty">
              <PixelMagnifier />
              <p className="search-dialog__empty-title">No matches for &ldquo;{query}&rdquo;</p>
              <p className="search-dialog__empty-sub">
                Try searching for Landing, Shader, Navigation, or @studio_nova.
              </p>
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`search-result ${idx === activeIndex ? 'search-result--active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  onSelectResult(item);
                  onClose();
                }}
              >
                <span className="search-result__swatch" style={{ background: item.gradient }} />
                <span className="search-result__info">
                  <div className="search-result__name">{item.title}</div>
                  <div className="search-result__meta">
                    {item.category} · {item.creator}
                  </div>
                </span>
                <span className="topbar__chip">{item.badge}</span>
              </button>
            ))
          )}
        </div>

        <div className="search-dialog__foot">
          <span className="search-dialog__hint">
            <kbd className="keycap">↑</kbd>
            <kbd className="keycap">↓</kbd>
            <span>Move</span>
          </span>
          <span className="search-dialog__hint">
            <kbd className="keycap">↵</kbd>
            <span>Open</span>
          </span>
          <span className="search-dialog__hint">
            <kbd className="keycap">esc</kbd>
            <span>Close</span>
          </span>
        </div>
      </div>
    </div>
  );
}
