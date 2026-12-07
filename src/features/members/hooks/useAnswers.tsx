// Local
import { isFromIntegration } from '../../../domain/origin';
import { usePersonRecords, useMemberPage } from '../../../queries/person';
import { integrationEntries, interestEntries } from '../../visitors';
import { hasAnswers } from '../model/answers';

export function useAnswers(personId: string) {
  const sensitive = usePersonRecords(personId).data?.sensitive ?? null;
  const page = useMemberPage(personId).data;

  const sections = [
    { title: 'Integração', entries: integrationEntries(sensitive) },
    { title: 'Ficha de interesse', entries: interestEntries(sensitive, page?.community.smallGroupNames ?? []) },
  ].filter((section) => hasAnswers(section.entries));

  return { sections, fromIntegration: isFromIntegration(page?.info.origin) };
}
