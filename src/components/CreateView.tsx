import { useState } from 'react';
import { BookOpen, Check, Copy, Download } from 'lucide-react';
import { siteConfig, type ViewId } from '../data/siteConfig';

interface CreateViewProps {
  onNavigate: (view: ViewId) => void;
}

export function CreateView({ onNavigate }: CreateViewProps) {
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<'overview' | 'guides'>('overview');
  const { createPage } = siteConfig;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(createPage.promptBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const cards = tab === 'overview' ? createPage.overviewCards : createPage.guideCards;

  return (
    <section className="create-page">
      <h1 className="display-title" style={{ textAlign: 'center' }}>
        <span className="shimmer-word" data-text={createPage.headlineShimmer}>
          {createPage.headlineShimmer}
        </span>
        {createPage.headlineAfter}
      </h1>

      <p className="create-subtitle">{createPage.subtitle}</p>

      <div className="create-actions">
        <button type="button" className="btn btn--cta btn--lg" onClick={handleCopy}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? 'Copied setup snippet' : 'Copy quickstart'}</span>
        </button>

        <button
          type="button"
          className="btn btn--secondary btn--lg"
          onClick={() => onNavigate('explore')}
        >
          <Download size={16} />
          <span>Browse UI blocks</span>
        </button>
      </div>

      <div style={{ marginTop: 14 }}>
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => setTab('guides')}
        >
          <BookOpen size={14} />
          <span>Read customization guides</span>
        </button>
      </div>

      <div className="prompt-card">
        <div className="prompt-card__head">
          <span className="prompt-card__title">{createPage.promptTitle}</span>
          <button type="button" className="btn btn--secondary btn--sm" onClick={handleCopy}>
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy snippet'}</span>
          </button>
        </div>
        <pre className="prompt-card__body">{createPage.promptBody}</pre>
        <div className="prompt-card__foot">{createPage.promptFootnote}</div>
      </div>

      <div className="underline-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'overview'}
          className={`underline-tab ${tab === 'overview' ? 'underline-tab--active' : ''}`}
          onClick={() => setTab('overview')}
        >
          Overview
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'guides'}
          className={`underline-tab ${tab === 'guides' ? 'underline-tab--active' : ''}`}
          onClick={() => setTab('guides')}
        >
          Detailed guides
        </button>
      </div>

      <div className="guides-grid">
        {cards.map((card) => (
          <article key={card.title} className="guide-card">
            <div className="guide-card__step">{card.step}</div>
            <h2 className="guide-card__title">{card.title}</h2>
            <p className="guide-card__text">{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
