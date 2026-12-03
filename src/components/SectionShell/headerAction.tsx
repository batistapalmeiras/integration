// React
import { createContext, ReactNode, useContext } from 'react';
import { createPortal } from 'react-dom';

export const HeaderActionSlotContext = createContext<HTMLElement | null>(null);

export function HeaderAction({ children }: { children: ReactNode }) {
  const slot = useContext(HeaderActionSlotContext);
  return slot ? createPortal(children, slot) : null;
}
