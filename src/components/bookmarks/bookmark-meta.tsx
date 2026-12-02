import { Accent } from '@/components/ui/accent';
import { AnimatePresence, motion, type MotionProps } from 'motion/react';
import type { JSX } from 'react';
import { LuX } from 'react-icons/lu';

type BookmarkMetaProps = {
  total: number;
  selectedTags: string[];
  onRemoveTag: (tagToRemove: string) => void;
};

export function BookmarkMeta({
  total,
  selectedTags,
  onRemoveTag
}: BookmarkMetaProps): JSX.Element {
  return (
    <div className='text-secondary flex flex-col justify-between gap-2 text-sm font-medium sm:flex-row'>
      <p className='shrink-0'>
        Showing <Accent>{total}</Accent> {total === 1 ? 'artwork' : 'artworks'}
      </p>
      {!!selectedTags.length && (
        <ul className='flex flex-wrap items-center gap-2 sm:justify-end'>
          <AnimatePresence>
            {selectedTags.map((tag) => (
              <motion.li
                {...variants}
                layout='position'
                className='main-border bg-accent-main/10 text-accent-main flex items-center 
                           gap-1 rounded-md px-2 py-1 text-xs font-medium'
                key={tag}
              >
                <Accent>{tag}</Accent>
                <button
                  type='button'
                  onClick={() => onRemoveTag(tag)}
                  className='hover:text-foreground smooth-tab'
                >
                  <LuX className='text-sm' />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

const variants: MotionProps = {
  initial: {
    scale: 0.9,
    opacity: 0
  },
  animate: {
    scale: 1,
    opacity: 1
  },
  exit: {
    scale: 0.9,
    opacity: 0
  }
};
