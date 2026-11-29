import { z } from 'zod';

export const contentFrontmatterSchema = z.strictObject({
  tags: z.array(z.string().trim().min(1)),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  publishedAt: z.iso.date(),
  bannerSrc: z
    .string()
    .regex(/^\/assets\/(?:[\w-]+\/)*[\w-][\w.-]*\.(?:avif|jpe?g|png|webp)$/i, {
      error: 'Expected an AVIF, JPEG, PNG, or WebP path starting with /assets/'
    }),
  bannerWidth: z.int().positive(),
  bannerHeight: z.int().positive(),
  bannerAlt: z.string().optional(),
  bannerLink: z.url().optional()
});

export const projectFrontmatterSchema = contentFrontmatterSchema.extend({
  category: z.string().optional(),
  github: z.url().optional(),
  link: z.url().optional(),
  youtube: z.url().optional()
});

export type ContentFrontmatter = z.infer<typeof contentFrontmatterSchema>;

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

type DerivedContentFields = {
  slug: string;
  readTime: string;
  lastUpdatedAt?: string;
};

export type Content = ContentFrontmatter & DerivedContentFields;

export type Blog = Content;

export type Project = ProjectFrontmatter & DerivedContentFields;

export const CONTENT_TYPES = ['blog', 'project'] as const;

export type ContentType = (typeof CONTENT_TYPES)[number];

export const PATH_CONTENT_TYPES = ['blog', 'projects'] as const;

export type PathContentType = (typeof PATH_CONTENT_TYPES)[number];
