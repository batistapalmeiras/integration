// Libs
import { onlyDigits } from 'bp-kit';
// Local
import { createVisitor } from '../../../shared/repositories/people';
import { CreateVisitorFormValues } from '../model/schemas';

export function useCreateVisitor() {
  const createPerson = (values: CreateVisitorFormValues) =>
    createVisitor({
      name: values.name.trim(),
      phone: onlyDigits(values.phone),
      age: values.age ? Number(values.age) : null,
      email: values.email || null,
    });

  return { createPerson };
}
