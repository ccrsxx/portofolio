import type { Metadata } from 'next';
import type { JSX } from 'react';
import {
  generateSlugMetadata,
  generateSlugStaticParams,
  SlugPage
} from '../../content-slug';

export const dynamicParams = false;

export function generateStaticParams(): Promise<{ slug: string }[]> {
  return generateSlugStaticParams('blog');
}

export function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return generateSlugMetadata('blog', params);
}

export default function BlogPost({
  params
}: {
  params: Promise<{ slug: string }>;
}): JSX.Element {
  return <SlugPage type='blog' params={params} />;
}
