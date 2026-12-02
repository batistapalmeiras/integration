// Libs
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors, Resolver } from 'react-hook-form';
// Local
import { MemberRecord } from '../../domain/memberRecords';
import { invalidateQueries, markPipelineStale } from '../../lib/queryCache';
import { queryKeys } from '../../lib/queryKeys';
import { MemberAddress, saveMemberAddress, saveMemberRecord } from '../../repositories/memberRecords';
import { memberRecordSchema } from './schema';
import { RecordSection } from './sections';

export function sectionResolver(section: RecordSection, optionalPhone: boolean): Resolver<MemberRecord> {
  const fullResolver = zodResolver(memberRecordSchema(optionalPhone));
  return async (values, context, options) => {
    const result = await fullResolver(values, context, options);
    const errors: FieldErrors<MemberRecord> = {};
    section.fields.forEach((field) => {
      const error = result.errors[field.name];
      if (error) errors[field.name] = error;
    });
    return Object.keys(errors).length > 0 ? { values: {}, errors } : { values, errors: {} };
  };
}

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
