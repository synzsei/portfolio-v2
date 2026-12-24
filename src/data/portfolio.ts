import type { Project } from './projects'

export const profile = {
  name: 'Dave',
  role: 'Full Stack Developer',
  available: true,
  bio: 'I build clean, modular full-stack applications with an emphasis on usability, accessibility, and scalability. I enjoy turning ideas into reliable, well-structured web experiences.',
  location: 'UTC+8 (Remote)',
  timeZone: 'Asia/Manila',
  email: 'kingnorway17@gmail.com',
  github: 'https://github.com/synzsei',
  resume: '/my-cv.pdf',
}

export const experience = [
  {
    role: 'Junior Web Developer',
    company: 'JSDigital',
    period: '2023 – Present',
    detail:
      'I build custom WordPress themes with Bootstrap and Advanced Custom Fields, maintain client sites and audit plugins, and turn Figma designs into responsive Shopify landing pages with JavaScript and REST API integrations for AJAX carts.',
  },
]

export const stack = [
  ['JavaScript', 'Interactive web applications'],
  ['React / Next.js', 'React interfaces and full-stack web apps'],
  ['Node.js', 'Server-side JavaScript'],
  ['Express.js', 'Web APIs'],
  ['Tailwind CSS', 'Responsive interfaces'],
  ['MongoDB', 'Document databases'],
  ['PostgreSQL', 'Relational databases'],
  ['WordPress', 'Custom themes and content management'],
  ['Shopify', 'Liquid templates and storefronts'],
] as const

// Entries with a `repo` replace that repository's GitHub details. Repositories without an entry
// appear on their own. The site orders them by date, see mergeProjects.
export const projects: Project[] = [
  {
    id: 'bytehive',
    name: 'ByteHive',
    title: 'ByteHive',
    color: '#7760ed',
    category: 'Community Q&A',
    art: '/art/orbit.webp',
    description:
      'A full-stack Q&A platform with a community forum, personalized dashboards, a reputation system, and real-time content delivery.',
    tools: ['React / Next.js', 'Tailwind CSS', 'MongoDB'],
    url: 'https://byte-hive.vercel.app/',
    repoUrl: 'https://github.com/deyvtech/ByteHive.git',
  },
  {
    id: 'fs-deluxe',
    name: 'FS Deluxe Ecommerce',
    title: 'FS Deluxe',
    color: '#f4bc24',
    category: 'Ecommerce management',
    art: '/art/board.webp',
    description:
      'A centralized control center for merchants to track inventory, process orders, and review sales analytics.',
    tools: ['JavaScript', 'React / Next.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    repoUrl: 'https://github.com/deyvtech/pern-ecommerce.git',
  },
  {
    id: 'shopify',
    name: 'Custom_Shopify_Build',
    title: 'Shopify',
    color: '#7cbd40',
    category: 'Shopify landing pages',
    art: '/art/prism.webp',
    description:
      'Custom Shopify landing pages built from Figma mockups using Liquid, HTML, CSS, and JavaScript, with particular attention to mobile shopping.',
    tools: ['Shopify'],
  },
  {
    id: 'wordpress',
    name: 'WordPress_Build',
    title: 'WordPress',
    color: '#258fdc',
    category: 'Custom WordPress theme',
    art: '/art/recall.webp',
    description:
      'A custom WordPress theme built from high-fidelity Figma designs, with responsive layouts and CSS tailored to the mockups.',
    tools: ['WordPress'],
  },
  {
    id: 'yt-clone',
    name: 'YT_Clone',
    title: 'YT Clone',
    color: '#ff6368',
    category: 'Video platform',
    art: '/art/pulse.webp',
    description: 'A YouTube-inspired media hub for browsing and watching videos.',
    tools: ['JavaScript', 'React / Next.js', 'Tailwind CSS'],
    url: 'https://youtube-clone-eta-kohl.vercel.app/',
    repoUrl: 'https://github.com/deyvtech/Youtube-Clone.git',
  },
  {
    id: 'synz-hub',
    name: 'Synz Hub',
    title: 'Synz Hub',
    color: '#1fa7a0',
    repo: 'synz-hub',
    category: 'Project management',
    art: '/art/kanban.svg',
    description:
      'A project management app where small teams organize their work into projects and track each task from start to finish.',
    tools: ['TypeScript', 'React / Next.js', 'Tailwind CSS', 'PostgreSQL'],
    url: 'https://synz-hub.vercel.app',
    repoUrl: 'https://github.com/synzsei/synz-hub',
  },
  {
    id: 'faith-connect',
    name: 'FaithConnect',
    title: 'FaithConnect',
    color: '#e0833a',
    repo: 'faith-connect',
    category: 'Church community app',
    art: '/art/halo.svg',
    description:
      'An Android app that gives each church a private community, with member roles, announcements, events, and RSVPs. In development.',
    tools: ['TypeScript', 'React Native', 'Expo', 'Hono', 'PostgreSQL'],
    repoUrl: 'https://github.com/synzsei/faith-connect',
  },
  {
    id: 'store-admin',
    name: 'Ecommerce Admin Dashboard',
    title: 'Store Admin',
    color: '#d65bb0',
    repo: 'ecommerce-admin-dashboard',
    category: 'Store back office',
    art: '/art/bars.svg',
    description:
      'A back office for a single online store, designed to bring products, orders, customers, and sales figures together with role-based staff access. In development.',
    tools: ['TypeScript', 'React / Next.js', 'Tailwind CSS', 'PostgreSQL'],
    repoUrl: 'https://github.com/synzsei/ecommerce-admin-dashboard',
  },
  {
    id: 'tally',
    name: 'Tally',
    title: 'Tally',
    color: '#4d7cf3',
    repo: 'animated-budget-tracker',
    category: 'Animated budget tracker',
    art: '/art/vox.webp',
    description:
      'A personal budget tracker for iOS and Android, designed so each expense drops into a vessel that fills as the budget is spent. In development.',
    tools: ['TypeScript', 'React Native', 'Expo', 'PostgreSQL'],
    repoUrl: 'https://github.com/synzsei/animated-budget-tracker',
  },
]

export const specialties = [
  {
    name: 'Full-Stack Development',
    text: 'I build interfaces and the underlying data flows for apps like merchant dashboards and community forums.',
    project: 'fs-deluxe',
  },
  {
    name: 'WordPress Development',
    text: 'I translate Figma designs into responsive WordPress themes and use Advanced Custom Fields to give clients control over their content.',
    project: 'wordpress',
  },
  {
    name: 'Shopify Development',
    text: 'I build custom storefront sections and landing pages with Liquid and use JavaScript and REST APIs for features such as AJAX carts.',
    project: 'shopify',
  },
]
