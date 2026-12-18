// Local
import { availableRelations, FAMILY_RELATIONS, relationLabel } from '../../src/shared/domain/family';

describe('family relations', () => {
  it('keeps father and mother apart, since they are different words', () => {
    expect(relationLabel('father')).toBe('Pai');
    expect(relationLabel('mother')).toBe('Mãe');
    expect(relationLabel('son_in_law')).toBe('Genro');
    expect(relationLabel('daughter_in_law')).toBe('Nora');
  });

  it('no longer offers the step relations for now', () => {
    expect(FAMILY_RELATIONS).toHaveLength(18);
    expect(FAMILY_RELATIONS).not.toContain('stepfather');
  });

  it('uses one option when the two forms only differ by the ending', () => {
    expect(relationLabel('child')).toBe('Filho(a)');
    expect(relationLabel('sibling')).toBe('Irmão(ã)');
    expect(relationLabel('cousin')).toBe('Primo(a)');
    expect(relationLabel('friend')).toBe('Amigo(a)');
    expect(relationLabel('friend', 'female')).toBe('Amiga');
    expect(relationLabel('fiance')).toBe('Noivo(a)');
    expect(relationLabel('fiance', 'female')).toBe('Noiva');
    expect(relationLabel('dating')).toBe('Namorado(a)');
    expect(relationLabel('dating', 'male')).toBe('Namorado');
  });

  it('names the single options by the gender of the relative when it is known', () => {
    expect(relationLabel('child', 'male')).toBe('Filho');
    expect(relationLabel('child', 'female')).toBe('Filha');
    expect(relationLabel('uncle', 'female')).toBe('Tia');
    expect(relationLabel('sibling', null)).toBe('Irmão(ã)');
    expect(relationLabel('father', 'female')).toBe('Pai');
  });

  it('starts with the spouse, the fiancé and the partner, then the children, grandparents, parents and siblings', () => {
    expect(FAMILY_RELATIONS.slice(0, 9)).toEqual([
      'spouse',
      'fiance',
      'dating',
      'child',
      'grandfather',
      'grandmother',
      'father',
      'mother',
      'sibling',
    ]);
  });

  it('offers only one of the spouse, the fiancé and the partner, since a person can have just one of them', () => {
    for (const taken of ['spouse', 'fiance', 'dating']) {
      const offered = availableRelations([taken]);
      expect(offered).not.toContain('spouse');
      expect(offered).not.toContain('fiance');
      expect(offered).not.toContain('dating');
      expect(offered).toContain('friend');
    }
  });

  it('stops offering the father and the mother once each one is registered', () => {
    expect(availableRelations([])).toEqual([...FAMILY_RELATIONS]);
    expect(availableRelations(['spouse'])).toContain('father');
    expect(availableRelations(['father', 'mother'])).not.toContain('father');
    expect(availableRelations(['father', 'mother'])).not.toContain('mother');
    expect(availableRelations(['child', 'child'])).toContain('child');
  });
});
