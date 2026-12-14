// Local
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { listVolunteerCandidates } from '../../../shared/repositories/volunteers';

export const useCandidates = () => useQuery(queryKeys.volunteerCandidates, listVolunteerCandidates);
