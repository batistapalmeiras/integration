// Libs
import { z } from 'zod';
// Local
import { completePhone } from '../../../lib/validation';

export const identificationSchema = z.object({ phone: completePhone });

export type IdentificationFormValues = z.infer<typeof identificationSchema>;

export const makeupAttendanceSchema = z.object({
  declaration: z.literal(true, 'Confirme que você assistiu a aula até o final.'),
  notes: z.string().optional(),
});

export type MakeupAttendanceFormValues = z.infer<typeof makeupAttendanceSchema>;
