// Local
import { PersonStatus } from '../../../shared/types/person';

export type ArchivedSort = 'name' | 'archived_desc' | 'archived_asc';

export interface ContactAttemptOutcome {
  toStatus: PersonStatus;
  clearWhatsAppOpened: boolean;
  noteOverride?: string;
}

export type DetailTab = 'integration' | 'membership' | 'makeup';

export interface DetailAccess {
  canSeeAnswers: boolean;
  makeupCount: number;
}

export interface InfoEntry {
  label: string;
  value: string;
  answered: boolean;
  wide: boolean;
}

export interface InfoSection {
  title: string;
  entries: InfoEntry[];
}

export type { Person, PersonStatus } from '../../../shared/types/person';

export type ContactResult = 'accepted' | 'declined' | 'no_response';

export interface UpdatePersonInput {
  name: string;
  phone: string;
  age?: string;
  email?: string;
}

export interface ContactAttemptRecord {
  id: string;
  result: ContactResult;
  created_at: string;
}
