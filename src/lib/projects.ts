import { findJson, getJson, once } from './api'

export interface ProjectMeta {
  title: string;
  description: string;
  date: string;
  dateEpoch: number;
  slug: string;
  excerpt?: string;
  tags?: string[];
  image?: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  rawContent?: string;
}

export const getAllProjects = once(() => getJson<ProjectMeta[]>('/api/projects'))

export const fetchProject = (slug: string) =>
  findJson<ProjectMeta>(`/api/projects/${encodeURIComponent(slug)}`)
