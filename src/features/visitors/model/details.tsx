// Local
import { isDirectSignup } from '../../../shared/domain/origin';
import { DetailAccess, DetailTab, Person } from './types';
import { INTEGRATION_REACHED, MEMBERSHIP_REACHED } from './constants';

export function detailTabs(person: Person, { canSeeAnswers, makeupCount }: DetailAccess): DetailTab[] {
  return [
    canSeeAnswers &&
      !isDirectSignup(person.origin) &&
      INTEGRATION_REACHED.includes(person.status) &&
      ('integration' as const),
    canSeeAnswers && MEMBERSHIP_REACHED.includes(person.status) && ('membership' as const),
    makeupCount > 0 && ('makeup' as const),
  ].filter((tab): tab is DetailTab => !!tab);
}
