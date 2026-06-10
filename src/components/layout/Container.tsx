import { HTMLAttributes, forwardRef } from 'react';
import { cx } from '../../lib/accessibility';

const sizes = {
  sm: 'max-w-xl',
  md: 'max-w-3xl',
  lg: 'max-w-6xl',
} as const;

type ContainerSize = keyof typeof sizes;

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = 'md', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cx(`mx-auto w-full ${sizes[size]} px-4 sm:px-6 lg:px-8`, className)}
        {...props}
      />
    );
  }
);
Container.displayName = 'Container';

