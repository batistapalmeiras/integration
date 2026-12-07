// Libs
import { zodResolver } from '@hookform/resolvers/zod';
import { Resolver } from 'react-hook-form';
// Local
import { StepSchema } from './schemas';
import { MembershipFormValues } from './types';

export function partialResolver(schemaOf: () => StepSchema): Resolver<MembershipFormValues> {
  return async (values, context, options) => {
    const { criteriaMode, fields, names, shouldUseNativeValidation } = options;

    const { errors } = await zodResolver(schemaOf(), undefined, { raw: true })(values, context, {
      criteriaMode,
      fields,
      names,
      shouldUseNativeValidation,
    });

    return Object.keys(errors).length > 0 ? { values: {}, errors } : { values, errors: {} };
  };
}
