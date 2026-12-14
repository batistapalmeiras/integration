// Components
import { HistoryCard } from '../../../../../shared/components/History';
// Local
import { visitTimeline } from '../../../../../shared/domain/personTimeline';
import { Person } from '../../../model/types';
import { usePersonHistory, useVisitorEvents } from '../../../../../shared/queries/person';
import { PersonProfileSummary } from '../../../../../shared/types/person';

interface IVisitHistoryProps {
  person: Person;
  profile: PersonProfileSummary;
}

export function VisitHistory({ person, profile }: IVisitHistoryProps) {
  const changes = usePersonHistory(person.id).data ?? [];
  const events = useVisitorEvents(person.id).data ?? [];

  const entries = visitTimeline({
    visitedOn: person.visited_on,
    changes,
    events,
    upcomingCoffeeDate: profile.coffee && !profile.coffee.attended ? profile.coffee.date : null,
    cohortName: profile.cohort?.name ?? null,
    membershipInterestSentAt: person.membership_interest_sent_at,
  });

  return (
    <HistoryCard
      title="Histórico"
      modalTitle={`Histórico de ${person.name}`}
      entries={entries}
      emptyText="Ainda não há registros."
    />
  );
}
