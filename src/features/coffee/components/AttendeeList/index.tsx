// Libs
import { text } from 'bp-kit';
// Components
import { List, ListGrow, ListHeader, ListSlot, ListStatusCell } from '../../../../shared/components/List';
// Local
import { hasRowActions } from '../../model/attendees';
import { PresenceChoice, AttendeeRow as Attendee  } from '../../model/types';
import { AttendeeRow } from '../AttendeeRow';

interface IAttendeeListProps {
  attendees: Attendee[];
  canPlan: boolean;
  canMark: boolean;
  onOpenProfile: (personId: string) => void;
  onCancel: (personId: string, personName: string) => void;
  onMark: (attendance: Attendee, presence: PresenceChoice) => void;
  onChangePresence: (attendance: Attendee) => void;
}

export function AttendeeList({ attendees, canPlan, canMark, ...handlers }: IAttendeeListProps) {
  const showStatus = attendees.some((attendance) => !hasRowActions(attendance, canPlan, canMark));

  return (
    <List>
      <ListHeader aria-hidden="true">
        <ListGrow>{text.fields.name}</ListGrow>
        {showStatus && (
          <>
            <ListStatusCell>Situação</ListStatusCell>
            <ListSlot $width={16} />
          </>
        )}
      </ListHeader>

      {attendees.map((attendance) => (
        <AttendeeRow key={attendance.id} attendance={attendance} canPlan={canPlan} canMark={canMark} {...handlers} />
      ))}
    </List>
  );
}
