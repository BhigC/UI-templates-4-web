import { useMemo, useState } from 'react';
import { Play, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { siteConfig, type ShowcaseItem, type ViewId } from '../data/siteConfig';

interface ShowcaseViewProps {
  selectedItemId: string | null;
  onSelectItem: (id: string) => void;
  onNavigate: (view: ViewId) => void;
}

const SHELVES: ShowcaseItem['shelf'][] = ['Featured picks', 'Most remixed', 'Starter kits'];

export function ShowcaseView({ selectedItemId, onSelectItem, onNavigate }: ShowcaseViewProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showGenres, setShowGenres] = useState(false);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(siteConfig.showcaseItems.map((item) => item.category)))],
    [],
  );

  const featuredSlides = siteConfig.showcaseItems.slice(0, 6);
  const currentFeatured =
    siteConfig.showcaseItems.find((item) => item.id === selectedItemId) ?? featuredSlides[0];

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return siteConfig.showcaseItems.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <section className="page-container">
      <div className="showcase-header">
        <h1 className="page-h1">Explore</h1>

        <div className="showcase-tools">
          <label className="inline-filter" aria-label="Filter showcase templates">
            <Search size={14} />
            <input
              type="search"
              placeholder="Filter templates..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => setShowGenres((prev) => !prev)}
          >
            <SlidersHorizontal size={13} />
            <span>Browse all categories</span>
          </button>
        </div>
      </div>

      {showGenres && (
        <div className="genre-pills" role="tablist" aria-label="Categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`genre-pill ${activeCategory === cat ? 'genre-pill--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="featured-stage">
        <div className="featured-stage__bg" style={{ background: currentFeatured.gradient }} />
        <div className="featured-stage__grid" />
        <div className="featured-stage__scrim" />

        <div className="featured-stage__content">
          <div className="featured-stage__meta">
            <span className="featured-stage__cat">{currentFeatured.category}</span>
            <h2 className="featured-stage__title">{currentFeatured.title}</h2>
            <p className="featured-stage__blurb">{currentFeatured.blurb}</p>

            <div className="featured-stage__actions">
              <button
                type="button"
                className="btn btn--cta btn--md"
                onClick={() => onNavigate('create')}
              >
                <Play size={14} fill="currentColor" />
                <span>Use template</span>
              </button>
              <button
                type="button"
                className="btn btn--secondary btn--md"
                onClick={() => onNavigate('home')}
              >
                <span>Live hero</span>
              </button>
            </div>

            <div className="featured-stage__author">
              <Sparkles size={13} />
              <span>{currentFeatured.creator}</span>
            </div>
          </div>

          <div className="featured-thumbs" aria-label="Featured templates">
            {featuredSlides.map((slide) => (
              <button
                key={slide.id}
                type="button"
                className={`featured-thumb ${slide.id === currentFeatured.id ? 'featured-thumb--active' : ''}`}
                style={{ background: slide.gradient }}
                onClick={() => onSelectItem(slide.id)}
                title={slide.title}
              >
                <span className="featured-thumb__label">{slide.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {SHELVES.map((shelf) => {
        const shelfItems = filteredItems.filter((item) => item.shelf === shelf);
        if (shelfItems.length === 0) return null;

        return (
          <div key={shelf} className="shelf">
            <h3 className="shelf__title">{shelf}</h3>
            <div className="shelf__grid">
              {shelfItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="template-card"
                  onClick={() => {
                    onSelectItem(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <div className="template-card__art" style={{ background: item.gradient }}>
                    <span className="template-card__badge">{item.badge}</span>
                    <span className="template-card__wordmark">{item.title}</span>
                  </div>
                  <span className="template-card__name">{item.title}</span>
                  <span className="template-card__sub">
                    {item.creator} · {item.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
