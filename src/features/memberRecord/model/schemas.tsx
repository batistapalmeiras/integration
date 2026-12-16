// Libs
import { isCompletePhone, isValidCpf, text } from 'bp-kit';
import { z } from 'zod';
// Local
import { MemberRecord, Profession, toProfession } from '../../../shared/domain/memberRecords';
import { optionalEmail } from '../../../shared/lib/validation';

const optional = z.string();

export const memberRecordSchema = (optionalPhone: boolean) =>
  z
    .object({
      name: z.string().trim().min(1, text.validation.required('o nome')),
      phone: z
        .string()
        .refine(
          (value) => (optionalPhone && value === '') || isCompletePhone(value),
          optionalPhone ? text.validation.phoneIncomplete : text.validation.required('o celular'),
        ),
      email: optionalEmail,
      membershipStatus: z.enum(['active', 'transferred', 'removed', 'deceased']),
      birthDate: optional,
      gender: z.enum(['male', 'female', '']),
      maritalStatus: z.enum(['single', 'married', 'widowed', 'divorced', 'stable_union', '']),
      profession: z.custom<Profession | ''>((value) => typeof value === 'string' && toProfession(value) !== '', 'Selecione a profissão'),
      addressZip: optional,
      addressStreet: optional,
      addressNumber: optional,
      addressComplement: optional,
      addressNeighborhood: optional,
      addressCity: optional,
      addressState: optional,
      addressReference: optional,
      cpf: z.string().refine((value) => value === '' || isValidCpf(value), text.validation.cpfInvalid),
      baptismChurch: optional,
      entryType: z.enum(['baptism', 'transfer_letter', 'acclamation', 'reconciliation', '']),
      originChurch: optional,
      councilId: optional,
    }) satisfies z.ZodType<MemberRecord>;
