import type { Translations } from '../i18n/translations';

type DescriptionKey = keyof Translations['projects']['descriptions'];
type MetricKey = keyof Translations['projects']['metrics'];

export type ProjectType = 'Commercial' | 'Full-Stack App' | 'Backend' | 'Client';

export interface ProjectLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface ProjectHighlightData {
  metric: MetricKey;
  color: string;
}

export interface MeshBlob {
  color: string;
  position: string;
}

export interface ProjectData {
  title: string;
  description: DescriptionKey;
  tags: string[];
  type: ProjectType;
  links: ProjectLink[];
  gradient: string;
  accentColor: string;
  surface: string;
  highlights: ProjectHighlightData[];
  meshBlobs: MeshBlob[];
}

export const heroProject: ProjectData = {
  title: 'ConqSite',
  description: 'conqsite',
  tags: ['Next.js', 'MongoDB', 'Discord OAuth', 'Konva', 'Leaflet', 'Tailwind'],
  type: 'Full-Stack App',
  gradient: 'var(--gradient-conqsite)',
  accentColor: '#F59E0B',
  surface: 'linear-gradient(145deg, rgba(0, 70, 48, 0.98) 0%, rgba(0, 35, 27, 0.98) 64%, rgba(198, 151, 254, 0.11) 100%)',
  highlights: [
    { metric: 'canvasEditor', color: 'rgba(245, 158, 11, 0.15)' },
    { metric: 'worldMap', color: 'rgba(239, 68, 68, 0.12)' },
    { metric: 'premiumSystem', color: 'rgba(245, 158, 11, 0.1)' },
  ],
  meshBlobs: [
    { color: 'rgba(198, 151, 254, 0.14)', position: 'top: -15%; right: -5%;' },
    { color: 'rgba(0, 211, 242, 0.10)', position: 'bottom: -10%; left: -10%;' },
  ],
  links: [
    { label: 'Live', url: 'https://conqsite.bard-dev.com', primary: true },
  ],
};

/** Secondary projects grouped into 2-column rows. */
export const secondaryProjects: ProjectData[][] = [
  [
    {
      title: 'Elysia Backend',
      description: 'elysiaBackend',
      tags: ['Bun', 'Elysia', 'MongoDB', 'Zod', 'JWT'],
      type: 'Backend',
      gradient: 'var(--gradient-denser)',
      accentColor: '#8B5CF6',
      surface: 'var(--surface-card)',
      highlights: [
        { metric: 'aiPowered', color: 'rgba(139, 92, 246, 0.15)' },
      ],
      meshBlobs: [
        { color: 'rgba(0, 211, 242, 0.12)', position: 'top: -15%; left: -10%;' },
        { color: 'rgba(198, 151, 254, 0.08)', position: 'bottom: -10%; right: -5%;' },
      ],
      links: [],
    },
    {
      title: 'Denser',
      description: 'denser',
      tags: ['Next.js', 'TypeScript', 'Hive Blockchain', 'Playwright', 'Turbo'],
      type: 'Commercial',
      gradient: 'var(--gradient-denser)',
      accentColor: '#06B6D4',
      surface: 'var(--surface-card)',
      highlights: [
        { metric: 'openSource', color: 'rgba(139, 92, 246, 0.15)' },
      ],
      meshBlobs: [
        { color: 'rgba(0, 211, 242, 0.12)', position: 'top: -10%; left: -5%;' },
        { color: 'rgba(198, 151, 254, 0.08)', position: 'bottom: 10%; right: -10%;' },
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/openhive-network/denser' },
        { label: 'Blog', url: 'https://blog.openhive.network', primary: true },
        { label: 'Wallet', url: 'https://wallet.openhive.network', primary: true },
      ],
    },
  ],
  [
    {
      title: 'ProjectHub',
      description: 'projectHub',
      tags: ['React 19', 'Zustand', 'DnD Kit', 'Recharts', 'Tailwind v4'],
      type: 'Full-Stack App',
      gradient: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-primary) 100%)',
      accentColor: '#F97316',
      surface: 'var(--surface-card)',
      highlights: [
        { metric: 'kanban', color: 'rgba(249, 115, 22, 0.15)' },
        { metric: 'roleSystem', color: 'rgba(234, 179, 8, 0.12)' },
      ],
      meshBlobs: [
        { color: 'rgba(198, 151, 254, 0.12)', position: 'top: -10%; right: -5%;' },
        { color: 'rgba(0, 211, 242, 0.10)', position: 'bottom: -15%; left: -10%;' },
      ],
      links: [
        { label: 'Live', url: 'https://projecthub.bard-dev.com', primary: true },
      ],
    },
    {
      title: 'Stasiak Opal',
      description: 'stasiakOpal',
      tags: ['React 19', 'TanStack Router', 'Tailwind'],
      type: 'Client',
      gradient: 'var(--gradient-denser)',
      accentColor: '#3B82F6',
      surface: 'var(--surface-card)',
      highlights: [
        { metric: 'clientProject', color: 'rgba(59, 130, 246, 0.15)' },
        { metric: 'seoOptimized', color: 'rgba(6, 182, 212, 0.12)' },
      ],
      meshBlobs: [
        { color: 'rgba(0, 211, 242, 0.12)', position: 'top: -10%; left: -5%;' },
        { color: 'rgba(198, 151, 254, 0.08)', position: 'bottom: -15%; right: -10%;' },
      ],
      links: [
        { label: 'Live', url: 'https://stasiak-opal.pl', primary: true },
      ],
    },
  ],
];
