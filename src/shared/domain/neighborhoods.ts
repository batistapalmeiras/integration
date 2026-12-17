// Local
import { slugify } from '../lib/pathFilters';

export interface MemberAddress {
  city: string | null;
  neighborhood: string | null;
}

export interface NeighborhoodStat {
  key: string;
  city: string;
  neighborhood: string;
  members: number;
  percent: number;
}

export interface NeighborhoodSummary {
  neighborhoods: NeighborhoodStat[];
  withNeighborhood: number;
  withoutNeighborhood: number;
}

const cleanName = (value: string | null) =>
  (value ?? '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function neighborhoodKey({ city, neighborhood }: MemberAddress): string | null {
  const cleanCity = cleanName(city);
  const cleanNeighborhood = cleanName(neighborhood);
  return cleanCity && cleanNeighborhood ? slugify(`${cleanCity} ${cleanNeighborhood}`) : null;
}

export interface MemberNeighborhood {
  key: string;
  name: string;
}

export function neighborhoodOf(city: string | null, neighborhood: string | null): MemberNeighborhood | null {
  const key = neighborhoodKey({ city, neighborhood });
  return key ? { key, name: cleanName(neighborhood) } : null;
}

function mostCommon(values: string[]): string {
  const counts = new Map<string, number>();
  values.forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'))[0][0];
}

export function summarizeNeighborhoods(addresses: MemberAddress[]): NeighborhoodSummary {
  const grouped = new Map<string, MemberAddress[]>();
  addresses.forEach((address) => {
    const key = neighborhoodKey(address);
    if (key) grouped.set(key, [...(grouped.get(key) ?? []), address]);
  });
  const withNeighborhood = [...grouped.values()].reduce((sum, group) => sum + group.length, 0);

  const neighborhoods = [...grouped.entries()]
    .map(([key, group]) => ({
      key,
      city: mostCommon(group.map((address) => cleanName(address.city))),
      neighborhood: mostCommon(group.map((address) => cleanName(address.neighborhood))),
      members: group.length,
      percent: (group.length / withNeighborhood) * 100,
    }))
    .sort((a, b) => b.members - a.members || a.neighborhood.localeCompare(b.neighborhood, 'pt-BR'));

  return {
    neighborhoods,
    withNeighborhood,
    withoutNeighborhood: addresses.length - withNeighborhood,
  };
}

export interface CityGroup {
  city: string;
  members: number;
  neighborhoods: NeighborhoodStat[];
}

export function groupByCity(stats: NeighborhoodStat[]): CityGroup[] {
  const grouped = new Map<string, NeighborhoodStat[]>();
  stats.forEach((stat) => grouped.set(stat.city, [...(grouped.get(stat.city) ?? []), stat]));

  return [...grouped.entries()]
    .map(([city, neighborhoods]) => ({
      city,
      members: neighborhoods.reduce((sum, stat) => sum + stat.members, 0),
      neighborhoods,
    }))
    .sort((a, b) => b.members - a.members || a.city.localeCompare(b.city, 'pt-BR'));
}

export const formatPercent = (percent: number): string =>
  `${percent.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
