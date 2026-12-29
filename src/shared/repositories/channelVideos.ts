// Local
import { supabase } from '../lib/supabase';
import { ChannelVideo } from '../types/channelVideo';

export async function listChannelVideos(): Promise<ChannelVideo[]> {
  const { data, error } = await supabase.functions.invoke<{ videos: ChannelVideo[] }>('list-channel-videos');
  if (error) throw error;
  return data?.videos ?? [];
}
