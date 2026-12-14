// Local
import { Relative } from '../../../shared/domain/family';
import { FamilyFormValues } from './types';

export const familyFormValues = (family: Relative[]): FamilyFormValues => ({
  hidden: [],
  links: family
    .filter((relative) => !relative.derived)
    .map((relative) => ({ relativeId: relative.id, relation: relative.relation })),
});
