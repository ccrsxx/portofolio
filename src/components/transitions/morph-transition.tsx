import { ViewTransition, type JSX, type ReactNode } from 'react';

type MorphTransitionProps = {
  name: string;
  children: ReactNode;
};

export function MorphTransition({
  name,
  children
}: MorphTransitionProps): JSX.Element {
  return (
    <ViewTransition name={name} share='morph' default='none'>
      {children}
    </ViewTransition>
  );
}
