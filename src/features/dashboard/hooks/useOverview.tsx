// Local
import { useQuery } from '../../../shared/lib/queryCache';

export function useOverview<T>(key: readonly unknown[], load: () => Promise<T>) {
  const query = useQuery(key, load);
  return { overview: query.data ?? null, loading: query.loading, error: query.error };
}
