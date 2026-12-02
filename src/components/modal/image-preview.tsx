import { DEFAULT_DIMENSION_SIZE, LazyImage } from '@/components/ui/lazy-image';
import { Loading } from '@/components/ui/loading';
import { preventBubbling } from '@/lib/helper';
import { useModal } from '@/lib/hooks/use-modal';
import { clsx } from 'clsx';
import Image from 'next/image';
import { useState, type ChangeEvent, type JSX } from 'react';
import { Modal } from './modal';

type ImagePreviewProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  tabIndex?: number;
  className?: string;
  customLink?: string;
  wrapperClassName?: string;
  disableAnimation?: boolean;
};

type NaturalDimension = {
  width: number;
  height: number;
};

export function ImagePreview({
  src,
  alt,
  width = DEFAULT_DIMENSION_SIZE,
  height = DEFAULT_DIMENSION_SIZE,
  tabIndex,
  className,
  customLink,
  wrapperClassName,
  disableAnimation
}: ImagePreviewProps): JSX.Element {
  const [naturalDimension, setNaturalDimension] =
    useState<NaturalDimension | null>(null);

  const { open, openModal, closeModal } = useModal();

  const handleLoadingComplete = ({
    target: { naturalWidth, naturalHeight }
  }: ChangeEvent<HTMLImageElement>): void => {
    if (naturalWidth && naturalHeight) {
      setNaturalDimension({ width: naturalWidth, height: naturalHeight });
    }
  };

  customLink ??= src;

  return (
    <>
      <Modal open={open} closeModal={closeModal}>
        {!naturalDimension ? (
          <Loading />
        ) : (
          <div className='relative mx-2'>
            <div className='group relative'>
              <Image
                className='max-h-[80vh] w-auto max-w-full rounded-md'
                src={src}
                alt={alt}
                width={naturalDimension.width}
                height={naturalDimension.height}
              />
              <a
                className='bg-background/40 text-foreground/80 hover:bg-accent-main! focus-visible:bg-accent-main! 
                           absolute right-0 bottom-0 mx-2 mb-2 translate-y-4 rounded-md px-2 py-1 text-sm opacity-0 outline-hidden 
                           transition group-hover:translate-y-0 group-hover:opacity-100 hover:text-white focus-visible:translate-y-0 
                           focus-visible:text-white focus-visible:opacity-100'
                href={customLink}
                target='_blank'
                rel='noreferrer'
                onClick={preventBubbling()}
              >
                {alt}
              </a>
            </div>
            <a
              className='text-foreground/80 hover:text-foreground hover:decoration-foreground focus-visible:text-foreground 
                           absolute -bottom-7 left-0 font-medium underline decoration-transparent underline-offset-2 outline-hidden 
                           transition-colors focus-visible:decoration-inherit'
              href={customLink}
              target='_blank'
              rel='noreferrer'
              onClick={preventBubbling()}
            >
              Open original
            </a>
          </div>
        )}
      </Modal>
      <button
        className={clsx(
          'smooth-tab grid transition hover:brightness-75',
          wrapperClassName
        )}
        tabIndex={tabIndex}
        onClick={openModal}
      >
        <LazyImage
          wrapperClassName='rounded-md'
          className={clsx('mx-auto cursor-pointer', className)}
          src={src}
          alt={alt}
          width={width}
          height={height}
          disableAnimation={disableAnimation}
          onLoad={handleLoadingComplete}
        />
      </button>
    </>
  );
}
