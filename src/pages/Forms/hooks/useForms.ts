// React
import { useSyncExternalStore } from 'react';
// Local
import { formsStore } from '../store';

const { getState, subscribe, ...actions } = formsStore;

export function useForms() {
  const state = useSyncExternalStore(subscribe, getState);
  return { ...state, ...actions };
}
