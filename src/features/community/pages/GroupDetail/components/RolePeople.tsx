// Libs
import { LucideIcon } from 'lucide-react';
// Components
import { InfoLine } from '../../../../../shared/components/InfoLine';
import { TonePill } from '../../../../../shared/components/StatusPill';
// Local
import { PersonInGroup } from '../../../../../shared/domain/communityGroups';
import { LeaderList } from '../styles/RolePeople';

interface IRolePeopleProps {
  icon: LucideIcon;
  singular: string;
  plural: string;
  people: PersonInGroup[];
  emptyText: string;
}

export function RolePeople({ icon, singular, plural, people, emptyText }: IRolePeopleProps) {
  return (
    <InfoLine icon={icon} label={people.length === 1 ? singular : plural} empty={people.length === 0}>
      {people.length === 0 ? (
        emptyText
      ) : (
        <LeaderList>
          {people.map((person) => (
            <TonePill key={person.id} $tone="success">
              {person.name}
            </TonePill>
          ))}
        </LeaderList>
      )}
    </InfoLine>
  );
}
