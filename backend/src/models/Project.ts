import { table, Row } from '../config/table';

export type ProjectCategory = 'Frontend' | 'Backend' | 'Full Stack' | 'AI/ML' | 'Other';

export interface IProject extends Row {
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  problem?: string;
  tradeoff?: string;
  technologies: string[];
  category: ProjectCategory;
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const Project = table<IProject>(
  'projects',
  [
    'title', 'slug', 'shortDescription', 'fullDescription', 'problem', 'tradeoff',
    'technologies', 'category', 'image', 'githubUrl', 'liveUrl', 'featured',
  ],
  { lowercase: ['slug'] },
);
