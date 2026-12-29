// React
import { ReactNode } from 'react';
// Local
import { useReveal } from '../hooks/useReveal';

interface IRevealProps {
  children: ReactNode;
}

export function Reveal({ children }: IRevealProps) {
  const ref = useReveal<HTMLElement>();

  return <main ref={ref}>{children}</main>;
}
