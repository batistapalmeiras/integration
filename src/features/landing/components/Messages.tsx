// Local
import { useChannelVideos } from '../hooks/useChannelVideos';
import {
  SERIES,
  SPOTIFY_URL,
  YOUTUBE_CHANNEL_URL,
  YOUTUBE_PLAYLIST_URL,
  YOUTUBE_THUMBNAIL_FILE,
  YOUTUBE_THUMBNAIL_URL,
  YOUTUBE_UPLOADS_ID,
  YOUTUBE_WATCH_URL,
} from '../model/constants';
import { SiteSection } from '../model/enums';
import { Container, Grid, Muted, Section, Subtitle, Title } from '../styles';
import { Cover, Duration, Links, SeriesLink, VideoDescription, VideoLink, VideoTitle } from '../styles/Messages';

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' };

export function Messages() {
  const videos = useChannelVideos();

  return (
    <Section id={SiteSection.Messages} $soft>
      <Container>
        <Title data-reveal>Mensagens</Title>
        <Grid>
          {videos.map(({ id, title, description, duration }) => (
            <VideoLink key={id} href={`${YOUTUBE_WATCH_URL}${id}`} {...EXTERNAL} data-reveal>
              <Cover>
                <img src={`${YOUTUBE_THUMBNAIL_URL}${id}${YOUTUBE_THUMBNAIL_FILE}`} alt="" loading="lazy" />
                {duration && <Duration>{duration}</Duration>}
              </Cover>
              <VideoTitle>{title}</VideoTitle>
              <VideoDescription>{description}</VideoDescription>
            </VideoLink>
          ))}
        </Grid>
        <Subtitle>Séries de mensagens</Subtitle>
        <Grid>
          {SERIES.map(({ id, title, videos }) => (
            <SeriesLink key={id} href={`${YOUTUBE_PLAYLIST_URL}${id}`} {...EXTERNAL} data-reveal>
              {title}
              <Muted>{videos} vídeos</Muted>
            </SeriesLink>
          ))}
        </Grid>
        <Links data-reveal>
          <a href={`${YOUTUBE_PLAYLIST_URL}${YOUTUBE_UPLOADS_ID}`} {...EXTERNAL}>
            Ver a playlist no YouTube
          </a>
          <a href={SPOTIFY_URL} {...EXTERNAL}>
            Ouvir no Spotify
          </a>
          <a href={YOUTUBE_CHANNEL_URL} {...EXTERNAL}>
            Canal da igreja
          </a>
        </Links>
      </Container>
    </Section>
  );
}
