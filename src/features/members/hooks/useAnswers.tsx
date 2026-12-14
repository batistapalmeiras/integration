// Local
import { isFromIntegration } from '../../../shared/domain/origin';
import { usePersonRecords, useMemberPage } from '../../../shared/queries/person';
import { integrationStoryEntries, interestEntries } from '../../visitors';
import { churchLifeEntries, hasAnswers } from '../model/answers';

export function useAnswers(personId: string) {
  const sensitive = usePersonRecords(personId).data?.sensitive ?? null;
  const page = useMemberPage(personId).data;
  const councils = page?.info.council ? [page.info.council] : [];

  const sections = [
    { title: 'Integração', entries: integrationStoryEntries(sensitive) },
    { title: 'Vida na igreja', entries: page ? churchLifeEntries(page.record, councils) : [] },
    { title: 'Ficha de interesse', entries: interestEntries(sensitive, page?.community.smallGroupNames ?? []) },
  ].filter((section) => hasAnswers(section.entries));

  return { sections, fromIntegration: isFromIntegration(page?.info.origin) };
}
