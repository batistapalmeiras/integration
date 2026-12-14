// Local
import { isFamilyRelation, Relative } from '../../../shared/domain/family';
import { suggestFamily } from '../../../shared/repositories/family';
import { FamilyLinkValue } from '../model/types';

export function useSuggestions(personId: string) {
  return (links: FamilyLinkValue[]): Promise<Relative[]> =>
    suggestFamily(
      personId,
      links.flatMap((link) =>
        isFamilyRelation(link.relation) ? [{ relativeId: link.relativeId, relation: link.relation }] : [],
      ),
    );
}
