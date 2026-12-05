// Local
import { AgeGroup } from '../../../domain/ageGroups';
import { EntryType } from '../../../types/church';
import { Gender, MaritalStatus, MembershipStatus } from '../../../domain/memberRecords';
import { MemberFlag } from '../../../domain/memberFlags';
import { MissingCommunity } from '../../../domain/missingCommunity';
import { RegistrationFilter } from '../../../domain/registrationCampaign';

export interface MemberFilters {
  status: MembershipStatus[];
  entryType: EntryType[];
  gender: Gender[];
  maritalStatus: MaritalStatus[];
  ageGroup: AgeGroup[];
  flag: MemberFlag[];
  missing: MissingCommunity[];
  registration: RegistrationFilter[];
  neighborhood: string[];
}

export type MemberSort = 'name_asc' | 'name_desc';
