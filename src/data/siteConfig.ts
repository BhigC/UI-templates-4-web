export type ViewId = 'home' | 'explore' | 'create';

export interface NavItem {
  id: string;
  label: string;
  view?: ViewId;
  href?: string;
  badge?: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  creator: string;
  blurb: string;
  gradient: string;
  accent: string;
  shelf: 'Featured picks' | 'Most remixed' | 'Starter kits';
}

export interface RadioStation {
  id: string;
  name: string;
  shortName: string;
  color: string;
  freq: number;
  tracks: string[];
}

export const siteConfig = {
  brandName: 'UI Templates 4 Web',
  shortBrand: 'UI4Web',
  primaryCtaLabel: 'Submit template',
  notificationsCount: 4,
  communityCount: 2,

  navItems: [
    { id: 'explore', label: 'Explore', view: 'explore' as ViewId },
    { id: 'showcase', label: 'Showcase', view: 'explore' as ViewId, badge: 'New v2 Kit' },
    { id: 'create', label: 'Create', view: 'create' as ViewId },
    { id: 'community', label: 'Community', href: '#footer' },
    { id: 'docs', label: 'Docs', view: 'create' as ViewId },
  ] satisfies NavItem[],

  hero: {
    pills: [
      {
        tag: 'New release',
        label: 'Introducing UI Templates 4 Web',
        targetView: 'create' as ViewId,
      },
      {
        icon: 'discord' as const,
        label: 'Join the showcase community',
        targetView: 'explore' as ViewId,
      },
    ],
    headlineBefore: 'Make the web ',
    headlineShimmer: 'fun',
    headlineAfter: ' again',
    subtitlePrefix: 'A showcase for the frontier of ',
    subtitleStrong: 'interactive web UI',
    subtitleSuffix: ' and templates',
    primaryCta: {
      label: 'Explore templates',
      sticker: 'Free & Open',
      targetView: 'explore' as ViewId,
    },
    secondaryCta: {
      label: 'Start building',
      targetView: 'create' as ViewId,
    },
  },

  showcaseItems: [
    {
      id: 'neon-arcade-shell',
      title: 'Neon Arcade Shell',
      category: 'Landing',
      badge: 'Featured',
      creator: '@studio_nova',
      blurb: 'Floating glass pill navbar, tactile embossed controls, and a live Bayer dither canvas.',
      gradient: 'linear-gradient(135deg, #0b1026 0%, #30177a 46%, #d9369b 100%)',
      accent: '#4b84ff',
      shelf: 'Featured picks',
    },
    {
      id: 'velvet-synth-dock',
      title: 'Velvet Synth Dock',
      category: 'Audio UI',
      badge: 'Interactive',
      creator: '@kairo',
      blurb: 'Floating bottom-right radio controller with multi-column channel popover and synth pulse.',
      gradient: 'linear-gradient(135deg, #0c2630 0%, #0d6678 52%, #59d9c5 100%)',
      accent: '#3dcb8c',
      shelf: 'Featured picks',
    },
    {
      id: 'command-glass-kit',
      title: 'Command Glass Kit',
      category: 'Navigation',
      badge: 'Component',
      creator: '@mira_ui',
      blurb: 'Keyboard-first command palette with instant fuzzy filtering and pixel-dither empty states.',
      gradient: 'linear-gradient(135deg, #1b1726 0%, #442f78 50%, #7c5cff 100%)',
      accent: '#a78bfa',
      shelf: 'Featured picks',
    },
    {
      id: 'prism-canvas-hero',
      title: 'Prism Canvas Hero',
      category: 'Shader',
      badge: 'Canvas',
      creator: '@ditherlab',
      blurb: '60fps ordered-dither plasma stage paired with a pointer-reactive 3D chrome medallion.',
      gradient: 'linear-gradient(135deg, #160c30 0%, #5e19a8 52%, #f472b6 100%)',
      accent: '#f472b6',
      shelf: 'Featured picks',
    },
    {
      id: 'studio-showcase-rail',
      title: 'Studio Showcase Rail',
      category: 'Gallery',
      badge: 'Layout',
      creator: '@arc_design',
      blurb: 'Cinema hero switcher with live thumbnail strip and horizontal curated card shelves.',
      gradient: 'linear-gradient(135deg, #1f1b14 0%, #6b4715 52%, #e8b93f 100%)',
      accent: '#e8b93f',
      shelf: 'Most remixed',
    },
    {
      id: 'agent-prompt-deck',
      title: 'Agent Prompt Deck',
      category: 'Developer',
      badge: 'Starter',
      creator: '@devflow',
      blurb: 'One-click copyable CLI & agent instructions paired with crisp underline documentation tabs.',
      gradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b4965 55%, #62b6cb 100%)',
      accent: '#62b6cb',
      shelf: 'Most remixed',
    },
    {
      id: 'tactile-button-set',
      title: 'Tactile Button Set',
      category: 'Design System',
      badge: 'Tokens',
      creator: '@bevelcraft',
      blurb: 'Dual-theme inner-bevel shadows that stay crisp across both #0a0a0b dark and #fafaf9 light.',
      gradient: 'linear-gradient(135deg, #1a1a1f 0%, #3a3a44 55%, #71717a 100%)',
      accent: '#e4e4e7',
      shelf: 'Most remixed',
    },
    {
      id: 'crt-jam-stage',
      title: 'Retro CRT Stage',
      category: 'Interactive',
      badge: '3D Frame',
      creator: '@phosphor',
      blurb: 'Asymmetric two-column feature stage with gold medallion badges and monitor preview framing.',
      gradient: 'linear-gradient(135deg, #211014 0%, #7d2336 52%, #f26a60 100%)',
      accent: '#f26a60',
      shelf: 'Starter kits',
    },
    {
      id: 'editorial-docs-shell',
      title: 'Minimal Docs Shell',
      category: 'Documentation',
      badge: 'Starter',
      creator: '@typegrid',
      blurb: 'Tight negative-tracking Geist headings, monospaced badges, and clean hairline dividers.',
      gradient: 'linear-gradient(135deg, #0d1f18 0%, #165942 52%, #3dcb8c 100%)',
      accent: '#3dcb8c',
      shelf: 'Starter kits',
    },
    {
      id: 'mobile-glass-drawer',
      title: 'Mobile Glass Drawer',
      category: 'Navigation',
      badge: 'Responsive',
      creator: '@ui4web',
      blurb: 'Compact mobile floating pill bar expanding into a blurred full-height slide-over menu.',
      gradient: 'linear-gradient(135deg, #101828 0%, #1d4ed8 55%, #38bdf8 100%)',
      accent: '#38bdf8',
      shelf: 'Starter kits',
    },
  ] satisfies ShowcaseItem[],

  createPage: {
    headlineShimmer: 'Create',
    headlineAfter: ' with UI Templates 4 Web',
    subtitle:
      'The tokens, interactive shells, and starter blocks you need to ship polished dark/light web experiences fast.',
    promptTitle: 'Clone and customize locally',
    promptBody: `git clone https://github.com/BhigC/UI-templates-4-web.git
cd UI-templates-4-web
npm install
npm run dev

# Edit brand copy, links, and showcase cards in src/data/siteConfig.ts
# Adjust dark/light palette, bevel tokens, and radii in src/styles/tokens.css`,
    promptFootnote: 'Built with React 19, TypeScript 5.8, and Vite 6. Requires Node 18+.',
    overviewCards: [
      {
        step: '01 / TOKENS',
        title: 'Dual-theme bevel architecture',
        text: 'Switch instantly between #0a0a0b obsidian dark and #fafaf9 warm stone light with tactile inner-highlight variables.',
      },
      {
        step: '02 / NAVIGATION',
        title: 'Floating pill & command search',
        text: 'Sticky glass topbar paired with a `/` hotkey command modal so users can search templates without touching the mouse.',
      },
      {
        step: '03 / CANVAS',
        title: 'Zero-dependency procedural art',
        text: 'Real-time Bayer 4x4 dithered shader and 3D spinning chrome coin rendered natively on HTML5 Canvas.',
      },
    ],
    guideCards: [
      {
        step: 'GUIDE 01',
        title: 'Rebrand in 60 seconds',
        text: 'Update brandName, navItems, hero copy, and footerLinks inside src/data/siteConfig.ts to tailor the template to any product.',
      },
      {
        step: 'GUIDE 02',
        title: 'Swap accent & bevel depth',
        text: 'Change --cta, --ctaH, and --embFace inside src/styles/tokens.css to match your brand color without touching component code.',
      },
      {
        step: 'GUIDE 03',
        title: 'Add custom views or routes',
        text: 'Extend the ViewId union in src/data/siteConfig.ts and register new page components in src/App.tsx.',
      },
    ],
  },

  radioStations: [
    {
      id: 'synthwave',
      name: 'UI4W Synthwave Radio',
      shortName: 'Synthwave',
      color: '#f472b6',
      freq: 220,
      tracks: ['Midnight Grid', 'Chrome Medallion', 'Neon Bevel', 'Electric 0054FF'],
    },
    {
      id: 'ambient',
      name: 'UI4W Ambient Radio',
      shortName: 'Ambient',
      color: '#38bdf8',
      freq: 174.61,
      tracks: ['Glass Horizon', 'Quiet Canvas', 'Dither Drift'],
    },
    {
      id: 'lofi',
      name: 'UI4W Lo-fi Radio',
      shortName: 'Lo-fi',
      color: '#c084fc',
      freq: 196,
      tracks: ['Late Night Build', 'Warm Stone', 'Coffee & Tokens'],
    },
    {
      id: 'pixel',
      name: 'UI4W Pixel Radio',
      shortName: 'Pixel',
      color: '#6366f1',
      freq: 261.63,
      tracks: ['Bayer 4x4', '8-Bit Shimmer', 'Arcade Loop'],
    },
    {
      id: 'citypop',
      name: 'UI4W City Pop Radio',
      shortName: 'City Pop',
      color: '#fb7185',
      freq: 246.94,
      tracks: ['Tokyo Night Bar', 'Velvet Chrome', 'Sunset Strip'],
    },
    {
      id: 'edm',
      name: 'UI4W Electronic Radio',
      shortName: 'Electronic',
      color: '#60a5fa',
      freq: 293.66,
      tracks: ['Pulse Driver', 'Subsurface', 'Hyperlink'],
    },
    {
      id: 'jazz',
      name: 'UI4W Jazz Radio',
      shortName: 'Jazz',
      color: '#fbbf24',
      freq: 164.81,
      tracks: ['Blue Note CSS', 'Brushed Steel', 'Velvet Room'],
    },
    {
      id: 'indie',
      name: 'UI4W Indie Radio',
      shortName: 'Indie',
      color: '#fb923c',
      freq: 233.08,
      tracks: ['Clean Commit', 'Weekend Ship', 'Open Source Sun'],
    },
    {
      id: 'orchestral',
      name: 'UI4W Orchestral Radio',
      shortName: 'Orchestral',
      color: '#e8b93f',
      freq: 146.83,
      tracks: ['Grand Opening', 'Overture in Blue', 'Final Render'],
    },
  ] satisfies RadioStation[],

  footerLinks: [
    { label: 'Explore', view: 'explore' as ViewId },
    { label: 'Create', view: 'create' as ViewId },
    { label: 'Showcase', view: 'explore' as ViewId },
    { label: 'Radio', href: '#radio' },
    { label: 'Docs', view: 'create' as ViewId },
    { label: 'Changelog', href: '#changelog' },
    { label: 'Terms', href: '#terms' },
    { label: 'Privacy', href: '#privacy' },
  ],
};
