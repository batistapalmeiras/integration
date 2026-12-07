// Local
import { UpdateStep } from './types';

export const UPDATE_STEP_TITLES: Record<UpdateStep, string> = {
  personal: 'Seus dados',
  contact: 'Contato',
  address: 'Endereço',
  profession: 'Sua profissão',
};

export const FULL_UPDATE_STEPS: UpdateStep[] = ['personal', 'contact', 'address'];

export const CONFIRMED_UPDATE_STEPS: UpdateStep[] = ['profession'];
