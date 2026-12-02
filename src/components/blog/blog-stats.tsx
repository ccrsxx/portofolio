import { ViewsCounter } from '@/components/contents/views-counter';
import { Accent } from '@/components/ui/accent';
import type { Blog } from '@/lib/types/contents';
import type { PropsForViews } from '@/lib/types/helper';
import type { JSX } from 'react';
import { LuClock, LuEye } from 'react-icons/lu';

type BlogStatProps = PropsForViews<Pick<Blog, 'readTime'>>;

export function BlogStats({
  slug,
  readTime,
  increment
}: BlogStatProps): JSX.Element {
  return (
    <div className='text-muted flex gap-4 text-sm font-medium'>
      <div className='flex items-center gap-1'>
        <LuClock className='size-4' />
        <Accent>{readTime}</Accent>
      </div>
      <div className='flex items-center gap-1'>
        <LuEye className='size-4' />
        <Accent>
          <ViewsCounter slug={slug} increment={increment} />
        </Accent>
      </div>
    </div>
  );
}
