// Local
import { MemberAddress, MemberRecord } from '../../../domain/memberRecords';
import { invalidateQueries, markPipelineStale } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { saveMemberAddress, saveMemberRecord } from '../../../repositories/memberRecords';

export async function saveRecord(personId: string, record: MemberRecord): Promise<void> {
  await saveMemberRecord(personId, record);
  await markPipelineStale();
  await invalidateQueries(queryKeys.memberPage(personId));
}

export async function saveAddress(personId: string, address: MemberAddress): Promise<void> {
  await saveMemberAddress(personId, address);
  await markPipelineStale();
  await invalidateQueries(queryKeys.memberPage(personId));
}
