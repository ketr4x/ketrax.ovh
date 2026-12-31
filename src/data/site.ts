export type ProjectCategory = 'web' | 'games' | 'tools';

export interface Project {
  index: string;
  name: string;
  description: string;
  stack: string;
  categories: ProjectCategory[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href?: string;
  copyValue?: string;
}

export const SITE = {
  domain: 'ketrax.ovh',
  url: 'https://ketrax.ovh',
  name: 'Bartosz Kosno',
  handle: 'ketr4x',
  twitterHandle: '@ketr4x',
  location: 'Poland',
  title: 'Bartosz Kosno — ketrax.ovh',
  description:
    'Bartosz Kosno (ketr4x) — student developer in Poland building interactive web explainers, Godot games, Flutter apps, and small desktop tools.',
  primaryEmail: 'mail@ketrax.ovh',
  secondaryEmail: 'ketraxpl@gmail.com',
  githubProfile: 'https://github.com/ketr4x',
  githubReposUrl: 'https://github.com/ketr4x?tab=repositories',
  repoCount: 32,
  nowUpdated: 'Dec 2026',
  copyright: '© 2026 Bartosz Kosno',
} as const;

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', handle: 'ketr4x', href: 'https://github.com/ketr4x' },
  { label: 'X', handle: '@ketr4x', href: 'https://x.com/ketr4x' },
  { label: 'Discord', handle: 'ketraxpl', copyValue: 'ketraxpl' },
  { label: 'Telegram', handle: '@ketraxpl', href: 'https://t.me/ketraxpl' },
  { label: 'itch.io', handle: 'KetraXPL', href: 'https://ketraxpl.itch.io' },
  { label: 'Steam', handle: 'ketr4x', href: 'https://steamcommunity.com/id/ketr4x' },
];

export const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web & Apps' },
  { id: 'games', label: 'Games' },
  { id: 'tools', label: 'Tools' },
];

export const PROJECTS: Project[] = [
  {
    index: '01',
    name: 'how-jpeg-works',
    description:
      'Interactive walkthrough of how baseline JPEG compresses images with live YCbCr conversion, 8×8 DCT blocks, quantization tables, and RLE.',
    stack: 'TypeScript',
    categories: ['web'],
    liveUrl: 'https://jpeg.ketrax.ovh',
    liveLabel: 'jpeg.ketrax.ovh',
    repoUrl: 'https://github.com/ketr4x/how-jpeg-works',
  },
  {
    index: '02',
    name: 'braess-paradox',
    description:
      'Interactive explainer on Braess’s Paradox showing how a zero-minute shortcut can lengthen everyone’s commute, with a live Nash vs. social-optimum flow solver, Canvas 2D traffic simulation, and spring-string physics toy.',
    stack: 'TypeScript',
    categories: ['web'],
    liveUrl: 'https://braess.ketrax.ovh',
    liveLabel: 'braess.ketrax.ovh',
    repoUrl: 'https://github.com/ketr4x/braess-paradox',
  },
  {
    index: '03',
    name: 'Deeper',
    description:
      'Shared recursive pixel canvas where you can zoom up to 1,000 layers deep into any pixel and draw inside it, with live SSE updates, a discovery map, artwork replay, artist profiles, and weekly challenges.',
    stack: 'TypeScript · React · Fastify · SQLite',
    categories: ['web'],
    repoUrl: 'https://github.com/ketr4x/deeper',
  },
  {
    index: '04',
    name: 'GHOSTED',
    description:
      'Multiplayer browser word game for 2–8 players where you add letters to either end, bluff, or challenge the last move without finishing a word, with solo play against bots and a daily puzzle.',
    stack: 'TypeScript · React · Cloudflare Workers',
    categories: ['web', 'games'],
    liveUrl: 'https://ghosted.ketrax.ovh',
    liveLabel: 'ghosted.ketrax.ovh',
    repoUrl: 'https://github.com/ketr4x/ghosted',
  },
  {
    index: '05',
    name: 'Rezonans',
    description:
      'Fast-paced parkour racing platformer built around echolocation and bouncing sound waves, playable solo, in local split-screen, or online.',
    stack: 'GDScript · Godot',
    categories: ['games'],
    liveUrl: 'https://rezonans.ketrax.ovh',
    liveLabel: 'rezonans.ketrax.ovh',
    repoUrl: 'https://github.com/ketr4x/Rezonans',
  },
  {
    index: '06',
    name: 'Wordle-CLI & Web',
    description:
      'Multi-platform Wordle across Android, Windows, Web, and a Python terminal client, backed by a Flask & SQLite API with Daily, Solo, ELO Ranked, and AI modes.',
    stack: 'Flutter · Python · Flask',
    categories: ['web', 'games'],
    liveUrl: 'https://wordle.ketrax.ovh',
    liveLabel: 'wordle.ketrax.ovh',
    repoUrl: 'https://github.com/ketr4x/wordle-cli',
  },
  {
    index: '07',
    name: 'PayBack',
    description:
      'Offline-first Flutter app for fronting group purchases and tracking who has paid you back, with flexible split modes, cent-accurate SQLite accounting, FIFO settlements, and chat reminders.',
    stack: 'Dart · Flutter · SQLite',
    categories: ['web', 'tools'],
    repoUrl: 'https://github.com/ketr4x/PayBack',
  },
  {
    index: '08',
    name: 'Zielony Portfel',
    description:
      'Offline Android wallet for managing Żabka gift cards, vouchers, and promo codes in local SQLite, with a CODE128 checkout barcode mode and a multi-card payment calculator.',
    stack: 'Dart · Flutter · Kotlin',
    categories: ['web', 'tools'],
    repoUrl: 'https://github.com/ketr4x/ZielonyPortfel',
  },
  {
    index: '09',
    name: 'taskbar-autohide-guard',
    description:
      'Event-driven Windows utility that automatically restores taskbar auto-hide after sleep, screen-off, and multi-monitor wakeups without restarting Explorer.',
    stack: 'C# · Windows',
    categories: ['tools'],
    repoUrl: 'https://github.com/ketr4x/taskbar-autohide-guard',
  },
  {
    index: '10',
    name: 'Motion',
    description:
      'Underwater co-op game built in Godot, playable directly in the browser.',
    stack: 'GDScript · Godot',
    categories: ['games'],
    liveUrl: 'https://motion.ketrax.ovh',
    liveLabel: 'motion.ketrax.ovh',
    repoUrl: 'https://github.com/ketr4x/Motion',
  },
  {
    index: '11',
    name: 'PingPal',
    description:
      'Mobile app to ping and find friends, paired with lightweight real-time chat and accounts.',
    stack: 'Dart · Flutter',
    categories: ['web'],
    repoUrl: 'https://github.com/ketr4x/PingPal',
  },
  {
    index: '12',
    name: 'AlienPizza',
    description:
      'Cross-platform AI pizza compatibility checker built for Hack Club Moonshot, pairing a Flutter UI with a FastAPI backend to rate random topping combos and generate backstories.',
    stack: 'Flutter · Python · FastAPI',
    categories: ['web'],
    repoUrl: 'https://github.com/ketr4x/AlienPizza',
  },
  {
    index: '13',
    name: 'moonshot-utils',
    description:
      'Hack Club Moonshot shop and leaderboard tracker that posts price changes and new product alerts to Slack, backed by Flask, SQLAlchemy, and a React dashboard.',
    stack: 'Python · Flask · React',
    categories: ['tools'],
    repoUrl: 'https://github.com/ketr4x/moonshot-utils',
  },
  {
    index: '14',
    name: 'HC-Slack-Migration',
    description:
      'Python CLI published on PyPI to estimate the remaining downtime during the Hack Club Slack workspace migration.',
    stack: 'Python · CLI',
    categories: ['tools'],
    liveUrl: 'https://pypi.org/project/hc-slack-migration/',
    liveLabel: 'PyPI',
    repoUrl: 'https://github.com/ketr4x/HC-Slack-Migration',
  },
];

export const NOW_ITEMS: string[] = [
  'Building interactive web explainers like [jpeg.ketrax.ovh](https://jpeg.ketrax.ovh) and [braess.ketrax.ovh](https://braess.ketrax.ovh) to make low-level formats and systems tactile in the browser.',
  'Polishing [Rezonans](https://rezonans.ketrax.ovh) and keeping small self-hosted services running under ketrax.ovh.',
  'Tinkering with Windows/Linux utilities, custom macropads, and weekend hardware builds.',
];

export const ABOUT_TEXT =
  'Outside of school I spend a lot of time shipping weekend projects, game jams, and small hardware builds with Hack Club, soldering custom keyboards and macropads, and occasionally working through algorithmic problems for the Polish Olympiad in Informatics.';

export const STACK: string[] = [
  'TypeScript',
  'Python',
  'Dart',
  'GDScript',
  'C#',
  'Flutter',
  'Flask',
  'Godot',
  'SQLite',
  'GitHub Actions',
];
