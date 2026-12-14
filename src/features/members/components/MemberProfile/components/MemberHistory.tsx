// Components
import { HistoryCard } from '../../../../../shared/components/History';
// Local
import { isDirectSignup } from '../../../../../shared/domain/origin';
import { membershipTimeline, visitTimeline } from '../../../../../shared/domain/personTimeline';
import { sortTimeline } from '../../../../../shared/domain/timeline';
import { recordFieldLabel } from '../../../../memberRecord';
import { useMemberEvents, usePersonHistory, useVisitorEvents } from '../../../../../shared/queries/person';
import { MemberPage } from '../../../../../shared/domain/memberRecords';

interface IMemberHistoryProps {
  personId: string;
  name: string;
  info: MemberPage['info'];
}

export function MemberHistory({ personId, name, info }: IMemberHistoryProps) {
  const changes = usePersonHistory(personId).data ?? [];
  const events = useMemberEvents(personId).data ?? [];
  const visitorEvents = useVisitorEvents(personId).data ?? [];

  const integration = isDirectSignup(info.origin)
    ? []
    : visitTimeline({
        visitedOn: info.visitedOn,
        changes: changes.filter((change) => change.toStatus !== 'member'),
        events: visitorEvents,
        upcomingCoffeeDate: null,
        cohortName: null,
        membershipInterestSentAt: null,
      });

  const membership = membershipTimeline({
    origin: info.origin,
    createdAt: info.createdAt,
    membershipInterestSentAt: info.membershipInterestSentAt,
    councilDate: info.council?.meetingDate ?? null,
    changes,
    events,
    communityJoins: info.communityJoins,
    fieldLabel: recordFieldLabel,
  });

  return (
    <HistoryCard
      title="Histórico"
      modalTitle={`Histórico de ${name}`}
      entries={sortTimeline([...integration, ...membership])}
      sections={[
        { title: 'Integração', entries: integration },
        { title: 'Membro', entries: membership },
      ]}
    />
  );
}
