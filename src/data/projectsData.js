export const TECH_REGISTRY = {
  nextjs: {
    label: 'Next.js',
    short: 'N',
    tone: 'border-white/20 bg-white/10 text-white',
  },
  react: {
    label: 'React',
    short: 'RE',
    tone: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  },
  tailwind: {
    label: 'Tailwind',
    short: 'TW',
    tone: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
  },
  node: {
    label: 'Node.js',
    short: 'ND',
    tone: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  },
  mongodb: {
    label: 'MongoDB',
    short: 'MG',
    tone: 'border-green-400/30 bg-green-500/10 text-green-300',
  },
  esp32: {
    label: 'ESP32 / RFID',
    short: 'IoT',
    tone: 'border-red-400/35 bg-red-500/10 text-red-300',
  },
  kotlin: {
    label: 'Kotlin',
    short: 'KT',
    tone: 'border-purple-400/30 bg-purple-500/10 text-purple-300',
  },
  figma: {
    label: 'Figma',
    short: 'FG',
    tone: 'border-rose-400/30 bg-rose-500/10 text-rose-300',
  },
};

// Drop screenshots into public/projects/<name>.png and set `image: "/projects/<name>.png"`
export const PROJECTS = [
  {
    id: 'librasync',
    title: 'LibraSync',
    status: 'Live',
    summary:
      'IoT smart RFID library management system pairing an ESP32 + RC522 reader with a React dashboard and Node.js API.',
    image: '/projects/librasync.png',
    builtWith: ['esp32', 'react', 'node', 'tailwind'],
    liveUrl: 'https://full-stack-app-orcin.vercel.app',
    repoUrl: 'https://github.com/NH-Bappy/full-stack-app',
    featured: true,
  },
  {
    id: 'bazar-dor',
    title: 'Bazar-Dor',
    status: 'Live',
    summary:
      'Full-stack market price tracker built during MERN/full-stack training with responsive mobile-first layouts.',
    image: '/projects/bazar-dor.png',
    builtWith: ['react', 'node', 'mongodb', 'tailwind'],
    liveUrl: 'https://bazar-dor-ochre-three.vercel.app',
    repoUrl: 'https://github.com/salmansync/bazar-dor',
    featured: true,
  },
  {
    id: 'nextgen-agency',
    title: 'NextGen Digital Agency',
    status: 'Live',
    summary:
      'Bilingual (EN/BN) agency landing experience with custom magnetic cursor, serverless sheets backend, and UI motion.',
    image: '/projects/nextgen.png',
    builtWith: ['nextjs', 'react', 'tailwind', 'figma'],
    liveUrl: 'https://salmansync.github.io/NextGenAgency/',
    repoUrl: 'https://github.com/salmansync/NextGenAgency',
    featured: true,
  },
  {
    id: 'calculator-project',
    title: 'Calculator_project',
    status: 'Shipped',
    summary:
      'Android scientific calculator built with Kotlin, Jetpack Compose (Material 3), MVVM, and Mozilla Rhino.',
    image: '/projects/calculator.png',
    builtWith: ['kotlin'],
    repoUrl: 'https://github.com/salmansync/Calculator_project',
    featured: true,
  },
  {
    id: 'calculator-project',
    title: 'Calculator_project',
    status: 'Shipped',
    summary:
      'Android scientific calculator built with Kotlin, Jetpack Compose (Material 3), MVVM, and Mozilla Rhino.',
    image: '/projects/calculator-python.png',
    builtWith: ['Python'],
    repoUrl: 'https://github.com/salmansync/CustomTkinter_Calculator_All',
    featured: true,
  },
  {
    id: 'portfolio-v2',
    title: 'SalmanSync Studio',
    status: 'Live',
    summary:
      'Editorial dark-grid portfolio featuring lanyard ID spring physics, multi-cursor choreography, and custom SVG masks.',
    image: '/projects/portfolio.png',
    builtWith: ['nextjs', 'react', 'tailwind'],
    repoUrl: 'https://github.com/salmansync/portfolio',
    featured: true,
  },
  {
    id: 'portfolio-v1',
    title: 'Protfolio-Complete',
    status: 'Live',
    summary:
      'A highly interactive, responsive, and visually engaging personal portfolio website built with HTML, CSS, JavaScript, and Three.js.',
    image: '/projects/portfolio-v1.png',
    builtWith: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
    liveUrl: 'https://salmansync.netlify.app/',
    repoUrl: 'https://github.com/salmansync/Protfolio-Complete',
    featured: true,
  },
];
