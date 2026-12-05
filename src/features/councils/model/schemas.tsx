// Libs
import { text } from 'bp-kit';
import { z } from 'zod';

export const councilSchema = z.object({ meetingDate: z.string().min(1, text.validation.required('a data')) });

export type CouncilFormValues = z.infer<typeof councilSchema>;
