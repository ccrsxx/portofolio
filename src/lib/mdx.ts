import {
  contentFrontmatterSchema,
  projectFrontmatterSchema,
  type Blog,
  type Content,
  type ContentFrontmatter,
  type ContentType,
  type PathContentType,
  type Project,
  type ProjectFrontmatter
} from '@/lib/types/contents';
import type { JSX } from 'react';
import { z } from 'zod';
import { getContentFiles } from './contents';
import {
  convertPathContentToContentType,
  removeContentExtension
} from './helper';
import { getContentLastUpdatedDate, getContentReadTime } from './mdx-utils';

export type ContentSlugProps = Pick<Content, 'readTime' | 'lastUpdatedAt'> & {
  type: ContentType;
  slug: string;
  suggestedContents: (Blog | Project)[];
};

/**
 * Returns the MDX contents props for a given content slug.
 */
export async function getContentSlugProps(
  type: PathContentType,
  slug: string
): Promise<ContentSlugProps> {
  const lastUpdatedAt = await getContentLastUpdatedDate(type, slug);

  const suggestedContents = await getSuggestedContents(type, [slug]);

  const readTime = await getContentReadTime(type, slug);

  const parsedContentType = convertPathContentToContentType(type);

  return {
    type: parsedContentType,
    slug,
    readTime,
    suggestedContents,
    ...(lastUpdatedAt && { lastUpdatedAt })
  };
}

/**
 * Returns all the contents within the selected content directory.
 */
export async function getAllContents<T extends PathContentType>(
  type: T,
  ignoreFiles?: string[]
): Promise<(T extends 'blog' ? Blog : Project)[]> {
  const contentPosts = await getContentFiles(type, ignoreFiles);

  const contents = await getContentByFiles(type, contentPosts);

  return contents;
}

export type SlugContentMarkdown = () => JSX.Element;

export type SlugContent = {
  meta: ContentFrontmatter | ProjectFrontmatter;
  Markdown: SlugContentMarkdown;
};

export async function getSlugContent(
  type: PathContentType,
  slug: string
): Promise<SlugContent> {
  const { frontmatter, default: Markdown } = (await import(
    `@/contents/${type}/${slug}.mdx`
  )) as { frontmatter?: unknown; default: SlugContentMarkdown };

  const schema =
    type === 'blog' ? contentFrontmatterSchema : projectFrontmatterSchema;

  const result = schema.safeParse(frontmatter);
  const contentPath = `src/contents/${type}/${slug}.mdx`;

  if (!result.success) {
    throw new Error(
      `Invalid frontmatter in ${contentPath}:\n${z.prettifyError(result.error)}`
    );
  }

  return { meta: result.data, Markdown };
}

/**
 * Get the contents by files.
 *
 * @param type The type of the content.
 * @param files The files of the content.
 * @returns The contents from the files.
 */
export async function getContentByFiles(
  type: PathContentType,
  files: string[]
): Promise<(Blog | Project)[]> {
  const contentPromises = files.map(async (file) => {
    const slug = removeContentExtension(file);

    const { meta } = await getSlugContent(type, slug);

    const readTime = await getContentReadTime(type, slug);

    return { ...meta, slug, readTime };
  });

  const contents = await Promise.all(contentPromises);

  return contents;
}

/**
 * Returns three random suggested contents.
 */
export async function getSuggestedContents(
  type: PathContentType,
  ignoreFiles?: string[]
): Promise<(Blog | Project)[]> {
  const contentFiles = await getContentFiles(type, ignoreFiles);

  const shuffledFiles = contentFiles
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);

  const randomShuffledFiles = shuffledFiles.slice(0, 3);

  const suggestedContents = await getContentByFiles(type, randomShuffledFiles);

  return suggestedContents;
}
