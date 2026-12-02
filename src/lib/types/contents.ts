import { z } from 'zod';

export const contentFrontmatterSchema = z.object({
  tags: z.array(z.string().trim().min(1)),
  title: z.string().trim().min(1),
  bannerAlt: z.string().optional(),
  bannerSrc: z
    .string()
    .regex(/^\/assets\/(?:[\w-]+\/)*[\w-][\w.-]*\.(?:avif|jpe?g|png|webp)$/i, {
      error: 'Expected an AVIF, JPEG, PNG, or WebP path starting with /assets/'
    }),
  bannerLink: z.url().optional(),
  publishedAt: z.iso.date(),
  description: z.string().trim().min(1)
});

export const projectFrontmatterSchema = contentFrontmatterSchema.extend({
  link: z.url().optional(),
  github: z.url().optional(),
  youtube: z.url().optional(),
  category: z.string().optional()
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
