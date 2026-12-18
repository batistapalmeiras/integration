// React
import { useEffect, useRef } from 'react';
// Libs
import { theme, useMediaQuery } from 'bp-kit';
import { LocateFixed } from 'lucide-react';
// Local
import { formatPercent } from '../../../../../shared/domain/neighborhoods';
import { bubbleIcon } from '../../../model/bubbleIcon';
import {
  CHURCH_FONT_SIZE,
  CHURCH_NAME,
  CHURCH_POSITION,
  CHURCH_Z_INDEX,
  EXTRA_FONT_SIZE,
  INITIAL_ZOOM,
  MAX_ZOOM,
  MIN_FONT_SIZE,
  MIN_ZOOM,
  SELECTED_ZOOM,
} from '../../../model/constants';
import { MapPlace } from '../../../model/types';
import { CenterButton, MapCanvas } from '../styles/NeighborhoodMap';

interface INeighborhoodMapProps {
  maps: typeof google.maps;
  places: MapPlace[];
  selectedKey: string | undefined;
  onSelect: (key: string) => void;
}

export function NeighborhoodMap({ maps, places, selectedKey, onSelect }: INeighborhoodMapProps) {
  const canvas = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const wideScreen = useMediaQuery(theme.media.aboveTablet);

  useEffect(() => {
    if (!canvas.current) return;

    map.current = new maps.Map(canvas.current, {
      center: CHURCH_POSITION,
      zoom: INITIAL_ZOOM,
      minZoom: MIN_ZOOM,
      disableDefaultUI: true,
      zoomControl: true,
      clickableIcons: false,
      gestureHandling: 'greedy',
    });

    new maps.Marker({
      map: map.current,
      position: CHURCH_POSITION,
      title: CHURCH_NAME,
      zIndex: CHURCH_Z_INDEX,
      icon: bubbleIcon(maps, CHURCH_NAME, CHURCH_FONT_SIZE, true),
    });
  }, [maps]);

  useEffect(() => {
    map.current?.setOptions({ zoomControl: wideScreen });
  }, [maps, wideScreen]);

  useEffect(() => {
    const biggest = places[0]?.members ?? 1;

    const markers = places.map((place) => {
      const selected = place.key === selectedKey;
      const fontSize = MIN_FONT_SIZE + EXTRA_FONT_SIZE * Math.sqrt(place.members / biggest);

      const marker = new maps.Marker({
        map: map.current,
        position: place.position,
        title: `${place.neighborhood} · ${formatPercent(place.percent)}`,
        zIndex: selected ? places.length + 1 : undefined,
        icon: bubbleIcon(maps, `${place.neighborhood} · ${place.members}`, fontSize, selected),
      });

      marker.addListener('click', () => {
        const current = map.current;
        if (current && selected) current.setZoom(Math.min((current.getZoom() ?? SELECTED_ZOOM) + 1, MAX_ZOOM));
        else onSelect(place.key);
      });

      return marker;
    });

    return () => markers.forEach((marker) => marker.setMap(null));
  }, [maps, places, selectedKey, onSelect]);

  useEffect(() => {
    const position = places.find((place) => place.key === selectedKey)?.position;
    if (!position || !map.current) return;
    map.current.panTo(position);
    map.current.setZoom(Math.max(map.current.getZoom() ?? 0, SELECTED_ZOOM));
  }, [places, selectedKey]);

  const centerOnChurch = () => {
    map.current?.panTo(CHURCH_POSITION);
    map.current?.setZoom(INITIAL_ZOOM);
  };

  return (
    <>
      <MapCanvas ref={canvas} />
      <CenterButton type="button" aria-label="Centralizar na igreja" onClick={centerOnChurch}>
        <LocateFixed size={20} aria-hidden="true" />
      </CenterButton>
    </>
  );
}
