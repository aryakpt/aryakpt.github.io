export interface Project {
  tag: string;
  title: string;
  image: string | null;
  description: string;
  techs: string[];
  status: 'Professional' | 'Personal' | 'Academic' | 'In Progress' | string;
  website?: string;
  github?: string;
}
