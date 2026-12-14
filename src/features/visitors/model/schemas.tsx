// Libs
import { z } from 'zod';
import { text } from 'bp-kit';
// Local
import { optionalEmail } from '../../../shared/lib/validation';

export const createVisitorSchema = z.object({
  name: z.string().min(1, text.validation.required('o nome')),
  phone: z.string().min(8, text.validation.required('um telefone válido')),
  age: z.string().optional(),
  email: optionalEmail.optional(),
});

export type CreateVisitorFormValues = z.infer<typeof createVisitorSchema>;

export const contactAttemptSchema = z.object({
  result: z.enum(['accepted', 'declined', 'no_response']),
});

export type ContactAttemptFormValues = z.infer<typeof contactAttemptSchema>;

export const communitySchema = z.object({
  smallGroupIds: z.array(z.string()),
  ministryIds: z.array(z.string()),
});

export type CommunityFormValues = z.infer<typeof communitySchema>;
