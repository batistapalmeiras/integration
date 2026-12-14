// React
import { useMemo } from 'react';
// Local
import { summarizeNeighborhoods } from '../domain/neighborhoods';
import { useQuery } from '../lib/queryCache';
import { queryKeys } from '../lib/queryKeys';
import { listMemberAddresses } from '../repositories/neighborhoods';

const useMemberAddresses = () => useQuery(queryKeys.memberAddresses, listMemberAddresses);

export function useNeighborhoodSummary() {
  const addresses = useMemberAddresses();
  const summary = useMemo(() => summarizeNeighborhoods(addresses.data ?? []), [addresses.data]);
  return { summary, loading: addresses.loading && !addresses.data, error: addresses.error };
}
