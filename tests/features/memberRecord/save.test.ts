// Libs
import { renderHook, waitFor } from '@testing-library/react';
// Local
import { MemberRecord } from '../../../src/shared/domain/memberRecords';
import { saveRecord } from '../../../src/features/memberRecord';
import { clearQueries, useQuery } from '../../../src/shared/lib/queryCache';
import { queryKeys } from '../../../src/shared/lib/queryKeys';

vi.mock('../../../src/shared/repositories/memberRecords', () => ({ saveMemberRecord: vi.fn().mockResolvedValue(undefined) }));

const record: MemberRecord = {
  name: 'Ana',
  phone: '',
  email: '',
  membershipStatus: 'removed',
  birthDate: '',
  gender: '',
  maritalStatus: '',
  profession: '',
  addressZip: '',
  addressStreet: '',
  addressNumber: '',
  addressComplement: '',
  addressNeighborhood: '',
  addressCity: '',
  addressState: '',
  addressReference: '',
  cpf: '',
  baptismChurch: '',
  entryType: '',
  originChurch: '',
  councilId: '',
};

describe('saveRecord', () => {
  afterEach(() => clearQueries());

  it('reloads the member page so the small group and ministries stay current', async () => {
    const summary = vi.fn().mockResolvedValue({ smallGroupName: 'PG Teste' });
    const { result } = renderHook(() => useQuery(queryKeys.memberPage('p1'), summary));
    await waitFor(() => expect(result.current.data).toBeDefined());

    await saveRecord('p1', record);

    expect(summary).toHaveBeenCalledTimes(2);
  });
});
