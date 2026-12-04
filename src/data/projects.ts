import type { ImageMetadata } from 'astro';
import type { Project } from '../types';

/**
 * Every allowed project status. Add a new status here and it becomes valid in
 * the list below and appears as a filter on the Projects page automatically.
 * The order here is the order of the filter buttons.
 */
export const PROJECT_STATUS = {
  PROFESSIONAL: 'Professional',
  PERSONAL: 'Personal',
  ACADEMIC: 'Academic',
  IN_PROGRESS: 'In Progress',
} as const;

export type ProjectStatus = (typeof PROJECT_STATUS)[keyof typeof PROJECT_STATUS];

export const PROJECT_STATUSES: readonly ProjectStatus[] = Object.values(PROJECT_STATUS);

/**
 * Project images live in `src/assets/images/` so Astro can optimize them
 * (WebP, responsive sizes). `image` below is just the file name in that folder.
 */
const IMAGE_DIR = '../assets/images/';
const imageModules = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

function resolveImage(fileName: string | null, projectTitle: string): ImageMetadata | null {
  if (!fileName) return null;
  const image = imageModules[`${IMAGE_DIR}${fileName}`];
  if (!image) {
    throw new Error(`Image "${fileName}" for project "${projectTitle}" was not found in src/assets/images/.`);
  }
  return image.default;
}

type ProjectEntry = Omit<Project, 'image'> & { image: string | null };

const projectEntries: ProjectEntry[] = [
  {
    tag: 'WEB APP',
    title: 'Taxora',
    image: 'taxora.png',
    description: 'AI assistant for Indonesian income tax (PPh) and VAT (PPN) questions. It answers with RAG over indexed regulations and cites the legal basis behind every answer.',
    techs: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'pgvector'],
    status: PROJECT_STATUS.PROFESSIONAL,
    website: 'https://taxora-app.vercel.app/',
    github: 'https://github.com/aryakpt/taxora-app',
  },
  {
    tag: 'INDUSTRY',
    title: 'Rock Imager Web App',
    image: null,
    description: 'Web application for Formulatrix\'s Rock Imager with design system implementation and real-time SignalR integration.',
    techs: ['React', 'Redux', 'SignalR'],
    status: PROJECT_STATUS.PROFESSIONAL,
    website: '',
    github: '',
  },
  {
    tag: 'INDUSTRY',
    title: 'Superapp Dashboard',
    image: null,
    description: 'Engagement dashboard for SUPER built with React and TypeScript, including design system management.',
    techs: ['React', 'TypeScript', 'Ant Design'],
    status: PROJECT_STATUS.PROFESSIONAL,
    website: '',
    github: '',
  },
  {
    tag: 'MOBILE',
    title: 'Superapp Flutter Migration',
    image: null,
    description: 'Cross-platform migration from Ionic to Flutter, focusing on mission and loyalty program modules.',
    techs: ['Flutter', 'Dart'],
    status: PROJECT_STATUS.PROFESSIONAL,
    website: '',
    github: '',
  },
  {
    tag: 'WEB APP',
    title: 'aMovies',
    image: 'aMovies.png',
    description: 'aMovies is a Netflix clone built with React. I learned React by watching YouTube videos to understand the folder structure, component lifecycle, and other key concepts.',
    techs: ['React', 'CSS', 'JavaScript'],
    status: PROJECT_STATUS.PERSONAL,
    website: 'https://amovies-aryakpt.netlify.app/',
    github: 'https://github.com/aryakpt/aMovies',
  },
  {
    tag: 'WEB APP',
    title: 'Pokego',
    image: 'pokego.png',
    description: 'Pokego is a website that provides detailed information about Pokémon and features a Pokémon guessing game.',
    techs: ['React', 'Typescript'],
    status: PROJECT_STATUS.PERSONAL,
    website: 'https://pokego-aryakpt.netlify.app/',
    github: 'https://github.com/aryakpt/pokego',
  },
  {
    tag: 'INDUSTRY',
    title: 'ISNPINSA Conference',
    image: 'inspinsa.png',
    description: 'International Seminar on New Paradigm and Innovation on Natural Sciences and its Application (ISNPINSA) is an annual conference organized by the Faculty of Science and Mathematics at Diponegoro University.',
    techs: ['PHP', 'CodeIgniter 4', 'Bootstrap'],
    status: PROJECT_STATUS.PROFESSIONAL,
    website: 'https://isnpinsa.undip.ac.id/',
    github: '',
  },
  {
    tag: 'INDUSTRY',
    title: 'Diponegoro Chemistry Fair',
    image: 'dcf.png',
    description: 'Diponegoro Chemistry Fair is an event featuring a high school chemistry competition, a national high school scientific writing competition, and a national seminar, organized by the Chemistry Student Association of Diponegoro University.',
    techs: ['HTML', 'CSS', 'JavaScript'],
    status: PROJECT_STATUS.PROFESSIONAL,
    website: '',
    github: '',
  },
  {
    tag: 'WEB APP',
    title: 'FSM Music Festival',
    image: 'fmsmusicfest.png',
    description: 'FSM Music Festival is a music concert that, in 2021, features the theme "Javanese Retro of Love."',
    techs: ['HTML', 'CSS', 'JavaScript'],
    status: PROJECT_STATUS.PERSONAL,
    website: 'https://aryakpt.github.io/fsmfestival/',
    github: 'https://github.com/aryakpt/fsmfestival',
  },
  {
    tag: 'WEB APP',
    title: 'P2M FKG UGM',
    image: 'p2m.png',
    description: 'P2M FKG UGM is a web application I developed during my Field Work Program (PKL).',
    techs: ['PHP', 'CodeIgniter 4', 'Bootstrap'],
    status: PROJECT_STATUS.PROFESSIONAL,
    website: '',
    github: '',
  },
  {
    tag: 'WEB APP',
    title: 'KoKeRu',
    image: 'kokeru.png',
    description: 'KoKeRu is a web application for room cleanliness control that coordinates all cleaning activities in a specific office. This project was one of my campus assignments.',
    techs: ['PHP', 'CodeIgniter 3', 'Bootstrap'],
    status: PROJECT_STATUS.ACADEMIC,
    website: '',
    github: 'https://github.com/dimaspndw/KoKeRu',
  },
  {
    tag: 'WEB APP',
    title: 'Aurora Blog',
    image: 'aurora.png',
    description: 'Aurora is a simple blog web application. This project was one of my assignments at university.',
    techs: ['PHP Native', 'Bootstrap'],
    status: PROJECT_STATUS.ACADEMIC,
    website: '',
    github: 'https://github.com/aryakpt/tubesPBPweb',
  },
];

export const projects: Project[] = projectEntries.map((project) => ({
  ...project,
  image: resolveImage(project.image, project.title),
}));
