// Local
import { CoffeePresence } from '../../../shared/domain/cafeSchedule';
import { Person } from '../../../shared/types/person';

export type PresenceChoice = 'came' | 'missed';

export type AttendeeState = Pick<AttendeeRow, 'coffee_event_id' | 'presence' | 'presenceEditable' | 'returning'>;

export interface CoffeeEvent {
  id: string;
  event_date: string;
  event_time: string;
}

interface CoffeeAttendance {
  id: string;
  person_id: string;
  coffee_event_id: string;
  attended: boolean;
}

export interface AttendeeRow extends CoffeeAttendance {
  person: Pick<Person, 'id' | 'name' | 'phone' | 'status' | 'class_invite_sent_at'>;
  presence: CoffeePresence;
  presenceEditable: boolean;
  returning: boolean;
}
