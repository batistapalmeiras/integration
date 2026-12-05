// React
import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, Empty, InfoBox, Skeleton, text, theme, useMediaQuery } from 'bp-kit';
import { ChevronLeft } from 'lucide-react';
// Components
import { BadgeRow, TextBadge } from '../../components/CountBadge';
import { PageHeader } from '../../components/PageHeader';
// Local
import { AppRoute } from '../../routes/paths';
import { membersPath } from '../Members/persistence';
import { errorMessage } from '../../lib/queryCache';
import { useNeighborhoodSummary } from '../../queries/neighborhoods';
import { NEIGHBORHOOD_POSITIONS } from '../../domain/neighborhoodPositions';
import { NeighborhoodRanking } from '../../components/NeighborhoodRanking';
import { useGoogleMaps } from './hooks/useGoogleMaps';
import { FloatingBack, FullScreen, MapFrame, MapLayout, MapSide, RankingScroll } from './styles';
import { MapPlace, NeighborhoodMap } from './components/NeighborhoodMap';
import { NeighborhoodSheet } from './components/NeighborhoodSheet';

const MAP_UNAVAILABLE = {
  'missing-key': 'Mapa indisponível: falta configurar a chave do Google Maps (VITE_GOOGLE_MAPS_API_KEY).',
  error: 'Não foi possível carregar o mapa. Atualize a página para tentar de novo.',
};

export function NeighborhoodMapPage() {
  const navigate = useNavigate();
  const { summary, loading, error } = useNeighborhoodSummary();
  const googleMaps = useGoogleMaps();
  const wideScreen = useMediaQuery(theme.media.aboveTablet);
  const [selectedKey, setSelectedKey] = useState<string>();

  const places = useMemo(
    () =>
      summary.neighborhoods.flatMap((stat): MapPlace[] => {
        const position = NEIGHBORHOOD_POSITIONS[stat.key];
        return position ? [{ ...stat, position }] : [];
      }),
    [summary.neighborhoods],
  );
  const withoutPosition = summary.neighborhoods.length - places.length;
  const select = useCallback((key: string) => setSelectedKey(key), []);

  const unavailable =
    googleMaps.status === 'missing-key' || googleMaps.status === 'error' ? MAP_UNAVAILABLE[googleMaps.status] : null;
  const selected = summary.neighborhoods.find((stat) => stat.key === selectedKey);

  const hasNeighborhoods = summary.neighborhoods.length > 0;
  const showMembers = () => {
    if (selected) navigate(membersPath({ status: ['active'], neighborhood: [selected.key] }));
  };

  if (
    !wideScreen &&
    !loading &&
    !error &&
    hasNeighborhoods &&
    googleMaps.status !== 'missing-key' &&
    googleMaps.status !== 'error'
  ) {
    return (
      <FullScreen>
        {googleMaps.status === 'ready' ? (
          <NeighborhoodMap maps={googleMaps.maps} places={places} selectedKey={selectedKey} onSelect={select} />
        ) : (
          <Skeleton $h="100%" />
        )}
        <FloatingBack type="button" aria-label="Voltar" onClick={() => navigate(AppRoute.Members)}>
          <ChevronLeft size={24} />
        </FloatingBack>
        <NeighborhoodSheet
          stats={summary.neighborhoods}
          selected={selected}
          onSelect={select}
          onShowMembers={showMembers}
        />
      </FullScreen>
    );
  }

  return (
    <div>
      <PageHeader title="Membros por bairro" back />

      {loading && <Skeleton $h="320px" />}
      {!loading && !!error && <Empty title={text.feedback.loadError} description={errorMessage(error) ?? ''} />}
      {!loading && !error && !hasNeighborhoods && (
        <Empty title="Nenhum bairro cadastrado" description="Os membros ainda não têm bairro e cidade no cadastro." />
      )}

      {!loading && !error && hasNeighborhoods && (
        <>
          <BadgeRow>
            <TextBadge>{`${summary.neighborhoods.length} bairros`}</TextBadge>
            {summary.withoutNeighborhood > 0 && <TextBadge>{`${summary.withoutNeighborhood} sem bairro`}</TextBadge>}
            {withoutPosition > 0 && <TextBadge>{`${withoutPosition} fora do mapa`}</TextBadge>}
          </BadgeRow>

          {unavailable && <InfoBox variant="warning">{unavailable}</InfoBox>}

          <MapLayout $withMap={!unavailable}>
            {!unavailable && (
              <MapFrame>
                {googleMaps.status === 'ready' && (
                  <NeighborhoodMap maps={googleMaps.maps} places={places} selectedKey={selectedKey} onSelect={select} />
                )}
                {googleMaps.status === 'loading' && <Skeleton $h="100%" />}
              </MapFrame>
            )}

            <MapSide>
              {selected && (
                <Button
                  variant="primary"
                  onClick={() => navigate(membersPath({ status: ['active'], neighborhood: [selected.key] }))}
                >
                  {`Ver membros de ${selected.neighborhood}`}
                </Button>
              )}
              <RankingScroll>
                <NeighborhoodRanking stats={summary.neighborhoods} selectedKey={selectedKey} onSelect={select} />
              </RankingScroll>
            </MapSide>
          </MapLayout>
        </>
      )}
    </div>
  );
}
