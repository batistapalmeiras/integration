// Libs
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors, Resolver } from 'react-hook-form';
// Local
import { MemberRecord } from '../../../shared/domain/memberRecords';
import { memberRecordSchema } from './schemas';
import { RecordSection } from './types';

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
