'use client';

import { clsx } from 'clsx';
import Image, { type ImageProps } from 'next/image';
import { type SyntheticEvent, useState } from 'react';

type LazyImageProps = ImageProps & {
  wrapperClassName?: string;
  disableAnimation?: boolean;
};

export function LazyImage({
  src,
  alt,
  width,
  height,
  className,
  wrapperClassName,
  disableAnimation,
  onLoad,
  ...rest
}: LazyImageProps): React.JSX.Element {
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
          'duration-500 hover:duration-300',
          loading
            ? `${additionalAnimationStyle} bg-border animate-pulse`
            : `${additionalAnimationStyle} bg-transparent`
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
