import { siteConfig, type ViewId } from '../data/siteConfig';
import { DitherBanner } from './DitherBanner';
import { DiscordIcon, PixelArrow } from './Icons';

interface HeroViewProps {
  onNavigate: (view: ViewId) => void;
}

export function HeroView({ onNavigate }: HeroViewProps) {
  const { hero } = siteConfig;

  return (
    <section className="hero-page">
      <div className="hero-pills">
        {hero.pills.map((pill) => (
          <button
            key={pill.label}
            type="button"
            className="announce-pill"
            onClick={() => onNavigate(pill.targetView)}
          >
            {'tag' in pill && pill.tag ? (
              <span className="announce-pill__tag">{pill.tag}</span>
            ) : (
              <span className="announce-pill__icon">
                <DiscordIcon />
              </span>
            )}
            <span>{pill.label}</span>
            <span className="pixel-arrow">
              <PixelArrow />
            </span>
          </button>
        ))}
      </div>

      <h1 className="display-title">
        {hero.headlineBefore}
        <br />
        <span className="shimmer-word" data-text={hero.headlineShimmer}>
          {hero.headlineShimmer}
        </span>
        {hero.headlineAfter}
      </h1>

      <p className="hero-subtitle">
        {hero.subtitlePrefix}
        <strong>{hero.subtitleStrong}</strong>
        {hero.subtitleSuffix}
      </p>

      <div className="hero-actions">
        <button
          type="button"
          className="btn btn--cta btn--lg"
          onClick={() => onNavigate(hero.primaryCta.targetView)}
        >
          <span>{hero.primaryCta.label}</span>
          <span className="cta-sticker">{hero.primaryCta.sticker}</span>
        </button>

        <button
          type="button"
          className="btn btn--secondary btn--lg"
          onClick={() => onNavigate(hero.secondaryCta.targetView)}
        >
          {hero.secondaryCta.label}
        </button>
      </div>

      <DitherBanner />
    </section>
  );
}
