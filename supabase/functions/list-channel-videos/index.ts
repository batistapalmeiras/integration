const FEED_URL = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCiU7zanypE5OozFNotIxtUg';
const UPLOADS_URL = 'https://www.youtube.com/playlist?list=UUiU7zanypE5OozFNotIxtUg';
const VIDEO_COUNT = 6;
const DESCRIPTION_LENGTH = 170;
const CACHE_MS = 30 * 60 * 1000;
const PAGE_HEADERS = {
  'Accept-Language': 'pt-BR',
  Cookie: 'SOCS=CAI',
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0 Safari/537.36',
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ChannelVideo {
  id: string;
  title: string;
  description: string;
  duration: string;
}

let cache: { videos: ChannelVideo[]; expiresAt: number } | null = null;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
}

function publicKeys(): string[] {
  const published = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') ?? '{}');
  return [...Object.values(published), Deno.env.get('SUPABASE_ANON_KEY')].filter(
    (key): key is string => typeof key === 'string',
  );
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" };

function textOf(entry: string, tag: string): string {
  const match = entry.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return (match?.[1] ?? '').replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, name: string) => ENTITIES[name]);
}

async function readDurations(): Promise<Map<string, string>> {
  try {
    const page = await (await fetch(UPLOADS_URL, { headers: PAGE_HEADERS })).text();
    const matches = page.matchAll(/"text":"((?:\d+:)?\d{1,2}:\d{2})"[\s\S]*?"videoId":"([\w-]{11})"/g);
    return new Map(
      Array.from(matches, ([, duration, id]) => [
        id,
        duration
          .split(':')
          .map((part) => part.padStart(2, '0'))
          .join(':'),
      ]),
    );
  } catch {
    return new Map();
  }
}

async function readChannel(): Promise<ChannelVideo[]> {
  const response = await fetch(FEED_URL);
  if (!response.ok) throw new Error(`Feed answered ${response.status}`);
  const entries = (await response.text()).split('<entry>').slice(1, VIDEO_COUNT + 1);
  const durations = await readDurations();

  return entries.map((entry) => {
    const id = textOf(entry, 'yt:videoId');
    return {
      id,
      title: textOf(entry, 'title'),
      description: textOf(entry, 'media:description').replace(/\s+/g, ' ').trim().slice(0, DESCRIPTION_LENGTH),
      duration: durations.get(id) ?? '',
    };
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (!publicKeys().includes(req.headers.get('apikey') ?? '')) return json({ error: 'Não autorizado' }, 401);

  if (cache && cache.expiresAt > Date.now()) return json({ videos: cache.videos });

  try {
    cache = { videos: await readChannel(), expiresAt: Date.now() + CACHE_MS };
  } catch (error) {
    console.error(error);
    if (!cache) return json({ error: 'Não foi possível ler o canal' }, 502);
  }

  return json({ videos: cache.videos });
});
