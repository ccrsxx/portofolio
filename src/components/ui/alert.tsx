import { clsx } from 'clsx';
import type { JSX } from 'react';
import { LuCircleAlert, LuCircleCheck, LuInfo } from 'react-icons/lu';

type AlertProps = {
  variant: 'info' | 'error' | 'success';
  message: string | JSX.Element;
  className?: string;
};

export function Alert({
  variant,
  message,
  className
}: AlertProps): JSX.Element {
  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <div className='shrink-0'>
        {variant === 'error' ? (
          <LuCircleAlert className='text-alert-error text-lg' />
        ) : variant === 'success' ? (
          <LuCircleCheck className='text-alert-success text-lg' />
        ) : (
          <LuInfo className='text-alert-info text-lg' />
        )}
      </div>
      <p className='text-primary/80 text-sm'>{message}</p>
    </div>
  );
}
