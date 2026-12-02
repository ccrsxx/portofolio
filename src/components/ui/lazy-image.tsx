'use client';

import { clsx } from 'clsx';
import Image, { type ImageProps } from 'next/image';
import { useState, type JSX, type SyntheticEvent } from 'react';

type LazyImageProps = ImageProps & {
  wrapperClassName?: string;
  disableAnimation?: boolean;
};

/**
 * Default base width and height for images that don't have a specified width and height
 * 72 rem = 1152 px
 */
export const DEFAULT_DIMENSION_SIZE = 1152;

export function LazyImage({
  src,
  alt,
  width = DEFAULT_DIMENSION_SIZE,
  height = DEFAULT_DIMENSION_SIZE,
  className,
  wrapperClassName,
  disableAnimation,
  onLoad,
  ...rest
}: LazyImageProps): JSX.Element {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = (e: SyntheticEvent<HTMLImageElement>): void => {
    onLoad?.(e);
    setLoading(false);
  };

  let additionalAnimationStyle = '';

  if (!disableAnimation) {
    additionalAnimationStyle = loading
      ? 'blur-md scale-110'
      : 'blur-none scale-100';
  }

  return (
    <span className={clsx('block overflow-hidden', wrapperClassName)}>
      <Image
        style={{
          transitionProperty: 'filter, scale, background-color'
        }}
        className={clsx(
          className,
          additionalAnimationStyle,
          'duration-500 hover:duration-300',
          loading ? 'bg-border animate-pulse' : 'bg-transparent'
        )}
        src={src}
        alt={alt}
        width={width}
        height={height}
        onLoad={handleLoadingComplete}
        {...rest}
      />
    </span>
  );
}
