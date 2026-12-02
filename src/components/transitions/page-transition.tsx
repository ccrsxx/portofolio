import {
  ViewTransition,
  type JSX,
  type ReactNode,
  type ViewTransitionClass
} from 'react';

type PageTransitionProps = {
  enter?: ViewTransitionClass;
  exit?: ViewTransitionClass;
  children: ReactNode;
};

export function PageTransition({
  enter = 'none', // default to none
  exit = 'slide-down',
  children
}: PageTransitionProps): JSX.Element {
  return (
    <ViewTransition enter={enter} exit={exit} default='none'>
      {children}
    </ViewTransition>
  );
}
