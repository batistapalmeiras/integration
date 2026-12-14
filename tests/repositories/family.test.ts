// Local
import { getFamily, setFamily } from '../../src/shared/repositories/family';

const { calls, supabase } = vi.hoisted(() => {
  const calls: { fn: string; args: unknown }[] = [];
  return {
    calls,
    supabase: {
      rpc: (fn: string, args: unknown) => {
        calls.push({ fn, args });
        return Promise.resolve({
          data: [
            { relation: 'mother', person_id: 'p1', name: 'Ana', gender: 'female', derived: false },
            { relation: 'child', person_id: 'c1', name: 'Zeca', gender: 'male', derived: false },
            { relation: 'spouse', person_id: 's1', name: 'Maria', gender: null, derived: false },
            { relation: 'sibling_in_law', person_id: 'k1', name: 'Zélia', gender: 'female', derived: true },
            { relation: 'unknown', person_id: 'x1', name: 'Fora', gender: null, derived: false },
          ],
          error: null,
        });
      },
    },
  };
});

vi.mock('../../src/shared/lib/supabase', () => ({ supabase }));

describe('family repository', () => {
  beforeEach(() => calls.splice(0));

  it('lists the spouse and children first, then the rest of the family, and leaves out kinds it does not know', async () => {
    const family = await getFamily('me');

    expect(family.map((relative) => relative.name)).toEqual(['Maria', 'Zeca', 'Ana', 'Zélia']);
    expect(family[1]).toMatchObject({ relation: 'child', gender: 'male', derived: false });
  });

  it('saves every link of the person in one call', async () => {
    await setFamily('me', [{ relativeId: 'c1', relation: 'child' }], ['g1']);

    expect(calls).toEqual([
      {
        fn: 'set_family_links',
        args: { p_person_id: 'me', p_links: [{ relative_id: 'c1', relation: 'child' }], p_hidden: ['g1'] },
      },
    ]);
  });
});
