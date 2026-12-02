import type { BookmarkTagWithCount } from '@/lib/helper';
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions
} from '@headlessui/react';
import { clsx } from 'clsx';
import { AnimatePresence, motion, type MotionProps } from 'motion/react';
import {
  Fragment,
  useState,
  type ChangeEvent,
  type JSX,
  type MouseEvent
} from 'react';
import { LuCheck, LuChevronsUpDown, LuX } from 'react-icons/lu';

type TagsFilterProps = {
  tags: BookmarkTagWithCount[];
  selectedTags: string[];
  onSelectTags: (tags: string[]) => void;
};

export function TagsFilter({
  tags,
  selectedTags,
  onSelectTags
}: TagsFilterProps): JSX.Element {
  const [query, setQuery] = useState('');

  const filteredTags =
    query === ''
      ? tags
      : tags.filter(({ tag }) =>
          tag.toLowerCase().includes(query.toLowerCase())
        );

  const handleQueryChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setQuery(e.target.value);
  };

  const handleClearSelection = (e: MouseEvent): void => {
    e.stopPropagation();
    onSelectTags([]);
    setQuery('');
  };

  const handleComboboxChange = (val: string[]): void => {
    onSelectTags(val);
  };

  const handleComboboxClose = (): void => {
    setQuery('');
  };

  let placeholder = 'Filter by tags...';

  if (selectedTags.length) {
    placeholder = `${placeholder} (${selectedTags.length} selected)`;
  }

  return (
    <Combobox
      as='div'
      multiple
      className='relative z-10'
      value={selectedTags}
      onChange={handleComboboxChange}
      onClose={handleComboboxClose}
    >
      {({ open }) => (
        <>
          <div className='relative flex items-center'>
            <ComboboxInput
              className='custom-input w-full pr-16'
              placeholder={placeholder}
              onChange={handleQueryChange}
            />
            {!!selectedTags.length && (
              <button
                className='text-muted hover:text-foreground smooth-tab absolute right-8'
                onClick={handleClearSelection}
              >
                <LuX className='text-lg' />
              </button>
            )}
            <ComboboxButton
              as='button'
              className='text-muted hover:text-foreground smooth-tab absolute right-2'
            >
              <LuChevronsUpDown className='text-lg' />
            </ComboboxButton>
          </div>
          <AnimatePresence mode='wait'>
            {open && (
              <ComboboxOptions as={Fragment} static>
                <motion.ul
                  className='main-border smooth-tab bg-background absolute left-0 mt-2 max-h-64
                             w-full overflow-auto rounded-md p-1 text-sm shadow-lg'
                  {...variants}
                >
                  {filteredTags.length === 0 && query !== '' ? (
                    <div className='text-muted relative cursor-default px-4 py-2 select-none'>
                      Nothing found.
                    </div>
                  ) : (
                    filteredTags.map(({ tag, count }) => (
                      <ComboboxOption
                        className='data-focus:bg-accent-main/10 data-selected:text-accent-main
                                      flex items-center gap-2 rounded-md px-4 py-2 transition-colors'
                        value={tag}
                        key={tag}
                      >
                        {({ selected }) => (
                          <>
                            <span className='text-accent-main flex size-5 shrink-0 items-center'>
                              {selected && <LuCheck className='text-lg' />}
                            </span>
                            <div className='flex items-center gap-1'>
                              <span
                                className={clsx(
                                  'block truncate',
                                  selected ? 'font-medium' : 'font-normal'
                                )}
                              >
                                {tag}
                              </span>
                              <span className='text-muted shrink-0 text-xs'>
                                ({count})
                              </span>
                            </div>
                          </>
                        )}
                      </ComboboxOption>
                    ))
                  )}
                </motion.ul>
              </ComboboxOptions>
            )}
          </AnimatePresence>
        </>
      )}
    </Combobox>
  );
}

const variants: MotionProps = {
  initial: { opacity: 0, y: -10 },
  animate: { opacity: 1, y: 0, transition: { type: 'spring', duration: 0.4 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
};
