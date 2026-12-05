// Local
import { isFamilyRelation, Relative } from '../../../domain/family';
import { suggestFamily } from '../../../repositories/family';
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
