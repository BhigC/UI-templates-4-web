import type { SVGProps } from 'react';

export function BrandEmblem({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="13" fill="currentColor" />
      <path
        d="M9.5 16.5C9.5 13 10.6 10.5 12 10.5C13.4 10.5 14 13 14 16.5C12.8 15.2 10.7 15.2 9.5 16.5Z"
        fill="var(--bg)"
      />
      <path
        d="M15.4 16.5C15.4 13 16.5 10.5 17.9 10.5C19.3 10.5 19.9 13 19.9 16.5C18.7 15.2 16.6 15.2 15.4 16.5Z"
        fill="var(--bg)"
      />
    </svg>
  );
}

export function PixelArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="18"
      height="12"
      viewBox="0 0 18 12"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <rect x="1" y="5" width="2" height="2" rx="0.4" opacity="0.45" />
      <rect x="4" y="5" width="2" height="2" rx="0.4" opacity="0.7" />
      <rect x="7" y="5" width="2" height="2" rx="0.4" opacity="0.9" />
      <rect x="10" y="5" width="2" height="2" rx="0.4" />
      <rect x="13" y="5" width="2" height="2" rx="0.4" />
      <rect x="10" y="2" width="2" height="2" rx="0.4" />
      <rect x="12" y="3.5" width="2" height="2" rx="0.4" />
      <rect x="12" y="6.5" width="2" height="2" rx="0.4" />
      <rect x="10" y="8" width="2" height="2" rx="0.4" />
    </svg>
  );
}

export function PixelMagnifier() {
  return (
    <svg width="112" height="84" viewBox="0 0 112 84" fill="none" aria-hidden="true">
      <path
        d="M56 26L94 46L56 66L18 46L56 26Z"
        fill="var(--s2)"
        stroke="var(--line2)"
        strokeWidth="1.5"
      />
      <path
        d="M18 46L56 66V72L18 52V46Z"
        fill="var(--s3)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <path
        d="M94 46L56 66V72L94 52V46Z"
        fill="var(--surface)"
        stroke="var(--line)"
        strokeWidth="1"
      />
      <rect x="48" y="34" width="6" height="16" rx="1" fill="var(--mu)" opacity="0.5" />
      <rect x="58" y="28" width="6" height="22" rx="1" fill="var(--mu)" opacity="0.75" />
      <rect x="68" y="38" width="6" height="12" rx="1" fill="var(--mu)" opacity="0.4" />
      <circle
        cx="49"
        cy="34"
        r="14"
        fill="var(--bg)"
        fillOpacity="0.65"
        stroke="var(--gold)"
        strokeWidth="3"
      />
      <circle
        cx="49"
        cy="34"
        r="10"
        stroke="var(--line2)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <path
        d="M59 44L68 53"
        stroke="var(--gold)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function XSocialIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function DiscordIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export function YoutubeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
