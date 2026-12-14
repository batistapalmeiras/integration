// Libs
import { theme } from 'bp-kit';
// Local
import { FONT_FAMILY, SHADOW_PADDING } from './constants';

export function bubbleIcon(maps: typeof google.maps, label: string, radius: number, selected: boolean): google.maps.Icon {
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
