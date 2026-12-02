import type { Metadata } from 'next';
import type { JSX } from 'react';
import {
  generateSlugMetadata,
  generateSlugStaticParams,
  SlugPage
} from '../../content-slug';

export const dynamicParams = false;

export function generateStaticParams(): Promise<{ slug: string }[]> {
  return generateSlugStaticParams('projects');
}

export function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return generateSlugMetadata('projects', params);
}

export default function ProjectPost({
  params
}: {
  params: Promise<{ slug: string }>;
}): JSX.Element {
  return <SlugPage type='projects' params={params} />;
}
