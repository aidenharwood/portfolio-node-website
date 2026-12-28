import { findJson, getJson, once } from './api'

export interface BlogPostMeta {
  title: string;
  date: string;
  dateEpoch: number;
  slug: string;
  excerpt?: string;
  rawContent?: string;
}

export const getAllPosts = once(() => getJson<BlogPostMeta[]>('/api/posts'))

export const fetchPost = (slug: string) =>
  findJson<BlogPostMeta>(`/api/posts/${encodeURIComponent(slug)}`)
