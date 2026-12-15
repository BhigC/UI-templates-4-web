import { siteConfig, type ViewId } from '../data/siteConfig';
import { DiscordIcon, XSocialIcon, YoutubeIcon } from './Icons';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="footer" className="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <span className="footer__brand">{siteConfig.brandName}</span>
          <a
            href="#footer"
            className="footer__social"
            aria-label="X"
            onClick={(e) => e.preventDefault()}
          >
            <XSocialIcon />
          </a>
          <a
            href="#footer"
            className="footer__social"
            aria-label="Discord"
            onClick={(e) => e.preventDefault()}
          >
            <DiscordIcon />
          </a>
          <a
            href="#footer"
            className="footer__social"
            aria-label="YouTube"
            onClick={(e) => e.preventDefault()}
          >
            <YoutubeIcon />
          </a>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          {siteConfig.footerLinks.map((item) =>
            'view' in item && item.view ? (
              <button
                key={item.label}
                type="button"
                className="footer__link"
                style={{ background: 'none', border: 'none', padding: 0 }}
                onClick={() => {
                  onNavigate(item.view);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                {item.label}
              </button>
            ) : (
              <a
                key={item.label}
                href={item.href ?? '#footer'}
                className="footer__link"
                onClick={(e) => e.preventDefault()}
              >
                {item.label}
              </a>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
