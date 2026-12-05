// Local
import { AttendeeRow } from './types';

const canChangePresence = (attendance: AttendeeRow): boolean =>
  attendance.presenceEditable && !attendance.person.class_invite_sent_at;

export const hasRowActions = (attendance: AttendeeRow, canPlan: boolean, canMark: boolean): boolean =>
  canPlan && !attendance.returning && (!canMark || canChangePresence(attendance));
