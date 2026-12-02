import { ViewTransition, type JSX, type ReactNode } from 'react';

type ListTransitionProps = {
  name: string;
  children: ReactNode;
};

export function ListTransition({
  name,
  children
}: ListTransitionProps): JSX.Element {
  return (
    <ViewTransition
      name={name}
      enter='fade-in'
      exit='fade-out'
      update='auto'
      default='none'
    >
      {children}
    </ViewTransition>
  );
}
