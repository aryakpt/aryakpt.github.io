import type { ImageMetadata } from 'astro';
import type { ProjectStatus } from './data/projects';

export interface Project {
  tag: string;
  title: string;
  /** Optimized by Astro at build time (see src/data/projects.ts). */
  image: ImageMetadata | null;
  description: string;
  techs: string[];
  status: ProjectStatus;
  website?: string;
  github?: string;
}
