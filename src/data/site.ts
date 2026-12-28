export type ProjectCategory = 'web' | 'games' | 'tools';

export interface Project {
  index: string;
  name: string;
  description: string;
  stack: string;
  categories: ProjectCategory[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const SITE = {
  domain: 'ketrax.ovh',
  name: 'Bartosz Kosno',
  handle: 'ketr4x',
  location: 'Poland',
  title: 'Bartosz Kosno — ketrax.ovh',
  description:
    'Bartosz Kosno (ketr4x) — student developer in Poland building interactive web explainers, Godot games, Flutter apps, and small desktop tools.',
  primaryEmail: 'mail@ketrax.ovh',
  secondaryEmail: 'ketraxpl@gmail.com',
  githubProfile: 'https://github.com/ketr4x',
  githubReposUrl: 'https://github.com/ketr4x?tab=repositories',
  repoCount: 27,
  copyright: '© 2026 Bartosz Kosno',
} as const;

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', handle: 'ketr4x', href: 'https://github.com/ketr4x' },
  { label: 'X', handle: '@ketr4x', href: 'https://x.com/ketr4x' },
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
    name: 'Rezonans',
    description:
      'Fast-paced parkour racing platformer built around echolocation and bouncing sound waves, playable solo, in local split-screen, or online.',
    stack: 'GDScript · Godot',
    categories: ['games'],
    liveUrl: 'https://ketraxpl.itch.io/rezonans',
    liveLabel: 'itch.io',
    repoUrl: 'https://github.com/ketr4x/Rezonans',
  },
  {
    index: '03',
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
    index: '04',
    name: 'taskbar-autohide-guard',
    description:
      'Event-driven Windows utility that automatically restores taskbar auto-hide after sleep, screen-off, and multi-monitor wakeups without restarting Explorer.',
    stack: 'C# · Windows',
    categories: ['tools'],
    repoUrl: 'https://github.com/ketr4x/taskbar-autohide-guard',
  },
  {
    index: '05',
    name: 'Motion',
    description:
      'Underwater co-op game built in Godot, playable directly in the browser.',
    stack: 'GDScript · Godot',
    categories: ['games'],
    liveUrl: 'https://motion-nexus.netlify.app/',
    liveLabel: 'Play',
    repoUrl: 'https://github.com/ketr4x/Motion',
  },
  {
    index: '06',
    name: 'PingPal',
    description:
      'Mobile app to ping and find friends, paired with lightweight real-time chat and accounts.',
    stack: 'Dart · Flutter',
    categories: ['web'],
    repoUrl: 'https://github.com/ketr4x/PingPal',
  },
  {
    index: '07',
    name: 'DashboardX',
    description:
      'Companion mobile app built to inspect telemetry and manage Xiaomi and Ninebot scooters.',
    stack: 'Dart · Flutter',
    categories: ['tools'],
    repoUrl: 'https://github.com/ketr4x/DashboardX',
  },
];

export const NOW_ITEMS: string[] = [
  'Building interactive web explainers like jpeg.ketrax.ovh to make low-level formats tactile in the browser.',
  'Polishing Rezonans and keeping small self-hosted services running under ketrax.ovh.',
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
