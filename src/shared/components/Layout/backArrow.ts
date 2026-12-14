// React
import { createContext, useContext } from 'react';

export const BackArrowHiddenContext = createContext(false);

export function useIsBackArrowHidden(): boolean {
  return useContext(BackArrowHiddenContext);
}
