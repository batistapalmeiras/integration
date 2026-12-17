// Local
import { formatPercent, groupByCity, neighborhoodKey, summarizeNeighborhoods } from '../../src/shared/domain/neighborhoods';

const address = (city: string | null, neighborhood: string | null) => ({
  city,
  neighborhood,
});

describe('neighborhoodKey', () => {
  it('ignores case, accents, spaces and the region in parentheses', () => {
    const plain = neighborhoodKey(address('Belo Horizonte', 'Diamante'));
    expect(neighborhoodKey(address(' belo  horizonte ', 'DIAMANTE (Barreiro)'))).toBe(plain);
    expect(neighborhoodKey(address('Belo Horizonte', 'Betânia'))).toBe(
      neighborhoodKey(address('belo horizonte', 'betania')),
    );
  });

  it('is empty without the city or the neighborhood', () => {
    expect(neighborhoodKey(address(null, 'Buritis'))).toBeNull();
    expect(neighborhoodKey(address('Belo Horizonte', ''))).toBeNull();
    expect(neighborhoodKey(address('Belo Horizonte', '(Barreiro)'))).toBeNull();
  });

  it('keeps the same neighborhood name in two cities apart', () => {
    expect(neighborhoodKey(address('Contagem', 'Centro'))).not.toBe(neighborhoodKey(address('Betim', 'Centro')));
  });
});

describe('summarizeNeighborhoods', () => {
  const addresses = [
    address('Belo Horizonte', 'Palmeiras'),
    address('Belo Horizonte', 'palmeiras'),
    address('Belo Horizonte', 'Palmeiras'),
    address('Belo Horizonte', 'Buritis'),
    address('Belo Horizonte', 'Diamante (Barreiro)'),
    address('Belo Horizonte', 'Diamante'),
    address('Belo Horizonte', 'Diamante'),
    address('Contagem', 'Cabral'),
    address('Belo Horizonte', null),
    address(null, null),
  ];

  it('counts the members of each neighborhood, biggest first then by name, merging spellings', () => {
    const { neighborhoods } = summarizeNeighborhoods(addresses);

    expect(neighborhoods.map((item) => [item.neighborhood, item.members])).toEqual([
      ['Diamante', 3],
      ['Palmeiras', 3],
      ['Buritis', 1],
      ['Cabral', 1],
    ]);
  });

  it('takes the percentage over the members that have a neighborhood', () => {
    const { neighborhoods, withNeighborhood, withoutNeighborhood } = summarizeNeighborhoods(addresses);

    expect(withNeighborhood).toBe(8);
    expect(withoutNeighborhood).toBe(2);
    expect(neighborhoods[1].percent).toBeCloseTo(37.5);
    expect(neighborhoods.reduce((sum, item) => sum + item.percent, 0)).toBeCloseTo(100);
  });

  it('has nothing to show when nobody has a neighborhood', () => {
    expect(summarizeNeighborhoods([address(null, null)])).toEqual({
      neighborhoods: [],
      withNeighborhood: 0,
      withoutNeighborhood: 1,
    });
  });
});

describe('formatPercent', () => {
  it('uses one decimal and the comma', () => {
    expect(formatPercent(18.4210526)).toBe('18,4%');
    expect(formatPercent(0.38)).toBe('0,4%');
  });
});

describe('groupByCity', () => {
  const stat = (city: string, neighborhood: string, members: number) => ({
    key: `${city}-${neighborhood}`,
    city,
    neighborhood,
    members,
    percent: 0,
  });

  it('puts each neighborhood under its city, the busiest city first', () => {
    const groups = groupByCity([
      stat('Contagem', 'Centro', 9),
      stat('Belo Horizonte', 'Buritis', 8),
      stat('Belo Horizonte', 'Diamante', 5),
      stat('Contagem', 'Eldorado', 2),
    ]);

    expect(groups.map((group) => [group.city, group.members])).toEqual([
      ['Belo Horizonte', 13],
      ['Contagem', 11],
    ]);
    expect(groups[0].neighborhoods.map((item) => item.neighborhood)).toEqual(['Buritis', 'Diamante']);
  });

  it('breaks a tie by the city name', () => {
    expect(groupByCity([stat('Contagem', 'Centro', 4), stat('Betim', 'Centro', 4)]).map((group) => group.city)).toEqual([
      'Betim',
      'Contagem',
    ]);
  });
});
