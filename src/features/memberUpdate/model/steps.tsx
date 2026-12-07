// Local
import { CONFIRMED_UPDATE_STEPS, FULL_UPDATE_STEPS } from './constants';
import { UpdateStep } from './types';

export const updateSteps = (confirmed: boolean): UpdateStep[] =>
  confirmed ? CONFIRMED_UPDATE_STEPS : FULL_UPDATE_STEPS;
