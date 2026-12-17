// Local
import { NeighborhoodStat } from '../../../shared/domain/neighborhoods';
import { AgeGroup } from '../../../shared/domain/ageGroups';
import { EntryType } from '../../../shared/types/church';
import { Gender, MaritalStatus, MembershipStatus } from '../../../shared/domain/memberRecords';
import { MemberFlag } from '../../../shared/domain/memberFlags';
import { MissingCommunity } from '../../../shared/domain/missingCommunity';
import { RegistrationFilter } from '../../../shared/domain/registrationCampaign';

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

export interface FlagRecipient {
  id: string;
  name: string;
  flags: MemberFlag[];
}

export type MemberSort = 'name_asc' | 'name_desc';

export interface MapPlace extends NeighborhoodStat {
  position: google.maps.LatLngLiteral;
}

export type GoogleMapsState =
  | { status: 'loading' }
  | { status: 'missing-key' }
  | { status: 'error' }
  | { status: 'ready'; maps: typeof google.maps };
