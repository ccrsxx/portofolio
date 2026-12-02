import { UnstyledLink } from '@/components/link/unstyled-link';
import { ImagePreview } from '@/components/modal/image-preview';
import { Accent } from '@/components/ui/accent';
import { ContentTag } from '@/components/ui/content-tag';
import { formatDate } from '@/lib/format';
import { preventBubbling } from '@/lib/helper';
import type { Bookmark } from '@/lib/types/bookmarks';
import type { JSX } from 'react';
import { LuExternalLink } from 'react-icons/lu';

type BookmarkCardProps = Bookmark & {
  selectedTags: string[];
};

export function BookmarkCard({
  tags,
  title,
  width,
  height,
  imageUrl,
  pixivUrl,
  createdAt,
  artistName,
  aiGenerated,
  selectedTags
}: BookmarkCardProps): JSX.Element {
  const isSelected = (tag: string): boolean => selectedTags.includes(tag);

  const displayTags = [
    ...tags.filter(isSelected),
    ...tags.filter((tag) => !isSelected(tag))
  ].slice(0, 3);

  return (
    <figure
      className='group relative mb-4 w-full break-inside-avoid overflow-hidden 
                 rounded-md shadow-sm hover:shadow-md'
    >
      <ImagePreview
        src={imageUrl}
        alt={`Artwork by ${artistName}`}
        width={width}
        height={height}
        tabIndex={-1}
        customLink={pixivUrl}
        wrapperClassName='w-full group-hover:brightness-75'
        className='h-auto w-full object-cover transition-transform group-hover:scale-110 hover:duration-500'
      />
      <UnstyledLink
        href={pixivUrl}
        className='smooth-tab bg-background/50 hover:bg-background/80 text-foreground absolute 
                   top-4 right-4 z-10 rounded-md p-2 opacity-0 transition-opacity duration-300 
                   group-hover:opacity-80 focus-visible:opacity-80'
        onClick={preventBubbling()}
        tabIndex={-1}
      >
        <LuExternalLink className='text-lg' />
      </UnstyledLink>
      {aiGenerated && (
        <ContentTag
          tag='p'
          className='gradient-background pointer-events-none absolute top-4 left-4 text-xs text-white 
                     opacity-0 transition-opacity duration-300 group-hover:opacity-80 focus-visible:opacity-80'
        >
          AI Generated
        </ContentTag>
      )}
      <figcaption
        className='from-background/80 via-background/20 pointer-events-none absolute inset-0 grid
                   content-end bg-linear-to-t to-transparent p-4 opacity-0 
                   transition-opacity duration-300 group-hover:opacity-80'
      >
        <p className='text-foreground line-clamp-1 text-lg font-bold'>
          {title}
        </p>
        <p className='text-secondary text-sm'>
          by <cite className='font-medium not-italic'>{artistName}</cite>
        </p>
        <p className='text-secondary mt-1 text-xs'>{formatDate(createdAt)}</p>
        <ul className='mt-2 flex flex-wrap items-center gap-2'>
          {displayTags.map((tag) => (
            <ContentTag
              tag='li'
              className='line-clamp-1 text-xs opacity-80'
              key={tag}
            >
              {isSelected(tag) ? <Accent>{tag}</Accent> : tag}
            </ContentTag>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
