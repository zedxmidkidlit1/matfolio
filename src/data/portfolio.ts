export const profile = {
  name: 'Matfolio',
  role: 'Product-minded Frontend Developer',
  location: 'Myanmar',
  email: 'hello@matfolio.dev',
  summary:
    'I design and build fast, accessible web interfaces with Astro, modern CSS, and component systems that feel precise on every screen.',
};

export const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#stack', label: 'Stack' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
];

export const stats = [
  { value: '6+', label: 'Production builds' },
  { value: '98', label: 'Lighthouse target' },
  { value: '22ms', label: 'Interaction budget' },
];

export const skills = [
  'Astro',
  'Tailwind CSS',
  'M3E Web Components',
  'TypeScript',
  'Design Systems',
  'Accessibility',
  'Performance',
  'Content Strategy',
];

export const projects = [
  {
    name: 'Studio Ledger',
    type: 'SaaS Interface',
    year: '2026',
    description:
      'A dense project dashboard for creative teams with responsive task views, client status, and fast filtering.',
    tags: ['Astro', 'Tailwind', 'UX Systems'],
  },
  {
    name: 'Signal School',
    type: 'Learning Platform',
    year: '2025',
    description:
      'A course experience focused on readable lesson pages, progress states, and admin publishing workflows.',
    tags: ['Content', 'Components', 'A11y'],
  },
  {
    name: 'Market Pulse',
    type: 'Data Product',
    year: '2025',
    description:
      'A compact analytics surface with calm visual hierarchy, instant scanning, and mobile-first report cards.',
    tags: ['Charts', 'Performance', 'Design'],
  },
];

export const process = [
  {
    step: '01',
    title: 'Clarify the product surface',
    body: 'Map the audience, core task, and constraints before choosing layout or component patterns.',
  },
  {
    step: '02',
    title: 'Prototype the real flow',
    body: 'Build with real content density, responsive states, keyboard paths, and failure states early.',
  },
  {
    step: '03',
    title: 'Harden the implementation',
    body: 'Ship with type checks, accessible semantics, fast loading, and reusable component boundaries.',
  },
];
