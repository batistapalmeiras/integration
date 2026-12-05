// Local
import { useQuery } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { listVolunteerCandidates } from '../../../repositories/volunteers';

export const useCandidates = () => useQuery(queryKeys.volunteerCandidates, listVolunteerCandidates);
