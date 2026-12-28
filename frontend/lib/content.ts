import {
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_SKILLS,
  FALLBACK_REPOS,
} from '@/lib/utils';
import { Profile, Project, Skill, GitHubRepo } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Server-side fetch that falls back to the built-in copy when the API is slow or offline
async function fromApi<T>(path: string, fallback: T, revalidate = 60): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`, { next: { revalidate }, signal: AbortSignal.timeout(1500) });
    const body = await res.json();
    return body?.success && body.data ? body.data : fallback;
  } catch (error) {
    console.warn(`Using built-in content for ${path}:`, error instanceof Error ? error.message : error);
    return fallback;
  }
}

export const getProfile = () => fromApi<Profile>('/profile', FALLBACK_PROFILE);
export const getProjects = () => fromApi<Project[]>('/projects?featured=true', FALLBACK_PROJECTS);
export const getSkills = () => fromApi<Skill[]>('/skills', FALLBACK_SKILLS);
export const getRepos = () => fromApi<GitHubRepo[]>('/github/repos', FALLBACK_REPOS, 300);
