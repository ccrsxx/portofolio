import { TechIcons } from '@/components/projects/tech-icons';
import { MorphTransition } from '@/components/transitions/morph-transition';
import { LazyImage } from '@/components/ui/lazy-image';
import type { Project } from '@/lib/types/contents';
import Link from 'next/link';
import type { JSX } from 'react';

export function ProjectCard({
  slug,
  tags,
  title,
  bannerSrc,
  bannerAlt,
  description
}: Omit<Project, 'readTime' | 'publishedAt'>): JSX.Element {
  return (
    <article className='grid' key={title}>
      <Link className='project-card clickable p-4' href={`/projects/${slug}`}>
        <h3 className='text-xl font-bold'>{title}</h3>
        <p className='text-secondary text-sm'>{description}</p>
        <TechIcons tags={tags} />
        <MorphTransition name={`post-image-${slug}`}>
          <LazyImage
            wrapperClassName='mt-3 rounded'
            className='h-36 w-full object-cover'
            src={bannerSrc}
            alt={bannerAlt ?? title}
            disableAnimation
          />
        </MorphTransition>
        <p className='animated-underline mt-2 w-fit'>See more →</p>
      </Link>
    </article>
  );
}
