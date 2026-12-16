// Local
import { savePersonCommunity } from '../../src/shared/repositories/communityGroups';

const { rpc, deleted, inserted, supabase } = vi.hoisted(() => {
  const rpc = vi.fn((): Promise<{ error: Error | null }> => Promise.resolve({ error: null }));
  const deleted: string[] = [];
  const inserted: string[] = [];
  const links: Record<string, { small_group_id?: string; ministry_id?: string }[]> = {
    person_small_groups: [{ small_group_id: 'g1' }],
    person_ministries: [],
  };
  const done = Promise.resolve({ data: null, error: null });
  return {
    rpc,
    deleted,
    inserted,
    supabase: {
      rpc,
      from: (table: string) => ({
        select: () => ({ eq: () => Promise.resolve({ data: links[table] ?? [], error: null }) }),
        delete: () => {
          deleted.push(table);
          return { eq: () => ({ in: () => done }) };
        },
        insert: () => {
          inserted.push(table);
          return done;
        },
        update: () => ({ eq: () => ({ select: () => ({ single: () => Promise.resolve({ data: { id: 'p1' }, error: null }) }) }) }),
      }),
    },
  };
});

vi.mock('../../src/shared/lib/supabase', () => ({ supabase }));

describe('savePersonCommunity', () => {
  beforeEach(() => {
    rpc.mockClear();
    deleted.length = 0;
    inserted.length = 0;
  });

  it('moves the person through move_person_group when one small group replaces another', async () => {
    await savePersonCommunity('p1', ['g2'], []).catch(() => undefined);

    expect(rpc).toHaveBeenCalledWith('move_person_group', {
      p_person_id: 'p1',
      p_kind: 'small_group',
      p_from_id: 'g1',
      p_to_id: 'g2',
    });
    expect(deleted).toEqual([]);
    expect(inserted).toEqual([]);
  });

  it('adds and removes links directly when it is not a single swap', async () => {
    await savePersonCommunity('p1', ['g2', 'g3'], []).catch(() => undefined);

    expect(rpc).not.toHaveBeenCalled();
    expect(deleted).toEqual(['person_small_groups']);
    expect(inserted).toEqual(['person_small_groups']);
  });
});
