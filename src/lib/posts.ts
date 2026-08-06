import React from "react";
import { PostBlock } from "./firebase";

export interface BlogPostFrontmatter {
  id: string;
  slug: string;
  title: string;
  titleAlign?: 'left' | 'center' | 'right';
  contentWidthPercent?: number;
  category: string;
  date: string;
  badge?: string;
  authorLabel?: string;
  summary: string;
  excerpt?: string;
  coverImage?: string;
  coverImageAlt?: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  articleTags?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  robots?: string;
  canonicalUrl?: string;
  schemaType?: string;
  schemaData?: Record<string, any>;
}

export interface BlogPost extends BlogPostFrontmatter {
  Component?: React.ComponentType<any>;
  content?: string;
  isCustomHtml?: boolean;
  customHtmlContent?: string;
  authorImage?: string;
  blocks?: PostBlock[];
  createdAt?: string;
  updatedAt?: string;
}

const DEFAULT_COVER_IMAGES: Record<string, string> = {};

export function parsePostDate(dateStr: string): number {
  if (!dateStr) return 0;
  const timestamp = Date.parse(dateStr);
  return isNaN(timestamp) ? 0 : timestamp;
}

export function getAllPosts(): BlogPost[] {
  return [];
}

export const POSTS: BlogPost[] = [];
export const BLOG_POSTS = POSTS;

export function getPostBySlugOrId(identifier: string): BlogPost | undefined {
  if (!identifier) return undefined;
  return undefined;
}
