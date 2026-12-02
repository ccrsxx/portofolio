import type { SortDirection } from '@tanstack/react-table';
import { clsx } from 'clsx';
import type { JSX } from 'react';
import type { IconType } from 'react-icons';
import { LuChevronDown, LuChevronUp } from 'react-icons/lu';

type SortIconProps = {
  isSorted: false | SortDirection;
  sortDirection: SortDirection;
};

export function SortIcon({
  isSorted,
  sortDirection
}: SortIconProps): JSX.Element {
  const Icon = Icons[sortDirection];

  return (
    <div
      className={clsx(
        'transition-opacity group-hover:opacity-100',
        isSorted ? 'opacity-100' : 'opacity-0'
      )}
    >
      <Icon
        className={clsx(
          'transition-colors',
          isSorted === sortDirection ? 'text-primary' : 'text-accent-foreground'
        )}
      />
    </div>
  );
}

const Icons: Record<SortDirection, IconType> = {
  asc: LuChevronUp,
  desc: LuChevronDown
};
