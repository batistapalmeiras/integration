// React
import { useSyncExternalStore } from 'react';
// Local
import { formsStore } from '../services/store';

const { getState, subscribe, ...actions } = formsStore;

export function useStore() {
  const state = useSyncExternalStore(subscribe, getState);
  return { ...state, ...actions };
}
