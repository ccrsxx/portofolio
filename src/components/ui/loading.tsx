import { clsx } from 'clsx';
import type { JSX } from 'react';
import { LuLoader } from 'react-icons/lu';

type LoadingProps = {
  className?: string;
  iconClassName?: string;
};

export function Loading({
  className = 'p-4',
  iconClassName = 'size-7'
}: LoadingProps): JSX.Element {
  return (
    <span className={clsx('flex justify-center', className)}>
      <LuLoader
        className={clsx('text-accent-main animate-spin', iconClassName)}
      />
    </span>
  );
}
