// React
import { useEffect, useRef } from 'react';
// Libs
import { theme, useMediaQuery } from 'bp-kit';
// Local
import { formatPercent, NeighborhoodStat } from '../../../domain/neighborhoods';
import { MapCanvas } from '../styles';

export interface MapPlace extends NeighborhoodStat {
  position: google.maps.LatLngLiteral;
}

interface INeighborhoodMapProps {
  maps: typeof google.maps;
  places: MapPlace[];
  selectedKey: string | undefined;
  onSelect: (key: string) => void;
}

const CHURCH_NAME = 'Igreja Batista Central no Palmeiras';
const CHURCH_POSITION = { lat: -19.9667318, lng: -43.9815418 };
const INITIAL_ZOOM = 14;
const SELECTED_ZOOM = 15;
const MAX_ZOOM = 18;
const CHURCH_Z_INDEX = 1000;
const MIN_RADIUS = 20;
const EXTRA_RADIUS = 14;
const SHADOW_PADDING = 8;
const FONT_FAMILY = theme.typography.fontFamily.replaceAll('"', "'");

function bubbleIcon(maps: typeof google.maps, label: string, radius: number, selected: boolean): google.maps.Icon {
  const size = (radius + SHADOW_PADDING) * 2;
  const center = size / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<defs><filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="2" flood-opacity="0.28"/></filter></defs>
<circle cx="${center}" cy="${center}" r="${radius}" fill="${selected ? theme.colors.primary : theme.colors.canvas}" filter="url(#s)"/>
<text x="${center}" y="${center}" text-anchor="middle" dominant-baseline="central" font-family="${FONT_FAMILY}" font-size="13" font-weight="700" fill="${selected ? theme.colors.canvas : theme.colors.ink}">${label}</text>
</svg>`;
  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    scaledSize: new maps.Size(size, size),
    anchor: new maps.Point(center, center),
  };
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
