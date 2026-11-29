import { MorphTransition } from '@/components/transitions/morph-transition';
import { Accent } from '@/components/ui/accent';
import { LazyImage } from '@/components/ui/lazy-image';
import type { BlogWithViews } from '@/lib/api';
import { formatDate } from '@/lib/format';
import type { Blog } from '@/lib/types/contents';
import Link from 'next/link';
import { ContentTag } from '../ui/content-tag';
import { BlogStats } from './blog-stats';

type BlogCardProps = Blog &
  Partial<Pick<BlogWithViews, 'views'>> & {
    isTagSelected?: (tag: string) => boolean;
  };

export function BlogCard({
  slug,
  tags,
  title,
  readTime,
  bannerSrc,
  bannerAlt,
  bannerWidth,
  publishedAt,
  description,
  bannerHeight,
  views: _views,
  bannerLink: _bannerLink,
  isTagSelected
}: BlogCardProps): React.JSX.Element {
  bannerAlt ??= title;

  return (
    <article className='grid'>
      <Link className='clickable' href={`/blog/${slug}`}>
        <div className='relative'>
          <MorphTransition name={`post-image-${slug}`}>
            <LazyImage
              wrapperClassName='rounded-t-md'
              className='h-36 w-full object-cover'
              src={bannerSrc}
              alt={bannerAlt}
              title={bannerAlt}
              width={bannerWidth}
              height={bannerHeight}
              disableAnimation
            />
          </MorphTransition>
          <ul className='absolute bottom-0 flex w-full justify-end gap-2 p-2'>
            {tags.map((tag) => (
              <ContentTag className='opacity-80' tag='li' key={tag}>
                {isTagSelected && isTagSelected(tag) ? (
                  <Accent>{tag}</Accent>
                ) : (
                  tag
                )}
              </ContentTag>
            ))}
          </ul>
        </div>
        <div className='p-4 [&>div]:mt-1'>
          <p className='text-primary text-lg font-bold'>{title}</p>
          <BlogStats slug={slug} readTime={readTime} />
          <p className='text-primary mt-4 text-sm font-bold'>
            {formatDate(publishedAt)}
          </p>
          <p className='text-secondary mt-2 text-sm'>{description}</p>
        </div>
      </Link>
    </article>
  );
}
