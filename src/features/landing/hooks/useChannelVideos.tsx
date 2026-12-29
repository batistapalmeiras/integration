// Local
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys, REFERENCE_STALE_TIME } from '../../../shared/lib/queryKeys';
import { listChannelVideos } from '../../../shared/repositories/channelVideos';
import { VIDEOS } from '../model/constants';

export function useChannelVideos() {
  const { data } = useQuery(queryKeys.channelVideos, listChannelVideos, { staleTime: REFERENCE_STALE_TIME });

  return data?.length ? data : VIDEOS;
}
