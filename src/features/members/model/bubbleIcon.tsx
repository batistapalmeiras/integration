// Libs
import { theme } from 'bp-kit';
// Local
import { FONT_FAMILY, PILL_PADDING_X, PILL_PADDING_Y, SHADOW_PADDING } from './constants';

const escapeXml = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const measureText = (text: string, fontSize: number) => {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return text.length * fontSize * 0.6;
  context.font = `700 ${fontSize}px ${FONT_FAMILY}`;
  return context.measureText(text).width;
};

export function bubbleIcon(
  maps: typeof google.maps,
  label: string,
  fontSize: number,
  selected: boolean,
): google.maps.Icon {
  const pillWidth = Math.ceil(measureText(label, fontSize)) + PILL_PADDING_X * 2;
  const pillHeight = Math.ceil(fontSize) + PILL_PADDING_Y * 2;
  const width = pillWidth + SHADOW_PADDING * 2;
  const height = pillHeight + SHADOW_PADDING * 2;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs><filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="2" flood-opacity="0.28"/></filter></defs>
<rect x="${SHADOW_PADDING}" y="${SHADOW_PADDING}" width="${pillWidth}" height="${pillHeight}" rx="${pillHeight / 2}" fill="${selected ? theme.colors.primary : theme.colors.canvas}" filter="url(#s)"/>
<text x="${width / 2}" y="${height / 2}" text-anchor="middle" dominant-baseline="central" font-family="${FONT_FAMILY}" font-size="${fontSize}" font-weight="700" fill="${selected ? theme.colors.canvas : theme.colors.ink}">${escapeXml(label)}</text>
</svg>`;

  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    scaledSize: new maps.Size(width, height),
    anchor: new maps.Point(width / 2, height / 2),
  };
}
