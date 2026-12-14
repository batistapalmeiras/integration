// Local
import { FamilyLink, isFamilyRelation } from '../../../shared/domain/family';
import { invalidateQueries } from '../../../shared/lib/queryCache';
import { setFamily } from '../../../shared/repositories/family';
import { FamilyFormValues } from '../model/types';

export async function saveFamily(personId: string, values: FamilyFormValues): Promise<void> {
  const links = values.links.flatMap((link): FamilyLink[] =>
    link.relativeId && isFamilyRelation(link.relation)
      ? [{ relativeId: link.relativeId, relation: link.relation }]
      : [],
  );

  await setFamily(personId, links, values.hidden);
  await invalidateQueries((key) => (key[0] === 'person' && key[2] === 'family') || key[0] === 'family');
}
