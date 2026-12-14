// React
import { useEffect, useRef } from 'react';
// Libs
import { theme, useMediaQuery } from 'bp-kit';
// Local
import { formatPercent } from '../../../../../shared/domain/neighborhoods';
import { bubbleIcon } from '../../../model/bubbleIcon';
import {
  CHURCH_NAME,
  CHURCH_POSITION,
  CHURCH_Z_INDEX,
  EXTRA_RADIUS,
  INITIAL_ZOOM,
  MAX_ZOOM,
  MIN_RADIUS,
  SELECTED_ZOOM,
} from '../../../model/constants';
import { MapPlace } from '../../../model/types';
import { MapCanvas } from '../styles/NeighborhoodMap';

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
      disableDefaultUI: true,
      zoomControl: true,
      clickableIcons: false,
      gestureHandling: 'greedy',
    });

    new maps.Marker({ map: map.current, position: CHURCH_POSITION, title: CHURCH_NAME, zIndex: CHURCH_Z_INDEX });
  }, [maps]);

  useEffect(() => {
    map.current?.setOptions({ zoomControl: wideScreen });
  }, [maps, wideScreen]);

  useEffect(() => {
    const biggest = places[0]?.members ?? 1;

    const markers = places.map((place) => {
      const selected = place.key === selectedKey;
      const radius = MIN_RADIUS + EXTRA_RADIUS * Math.sqrt(place.members / biggest);
      const text = formatPercent(place.percent);

      const marker = new maps.Marker({
        map: map.current,
        position: place.position,
        title: `${place.neighborhood} · ${formatPercent(place.percent)}`,
        zIndex: selected ? places.length + 1 : undefined,
        icon: bubbleIcon(maps, text, radius, selected),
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

  return <MapCanvas ref={canvas} />;
}
