// Libs
import { z } from 'zod';
import { text } from 'bp-kit';
// Local
import { MARITAL_STATUS_LABELS } from '../../../shared/domain/memberRecords';
import { BAPTISM_CHURCH } from '../../../shared/domain/signupAnswers';
import { YES_NO_LABELS } from '../../../shared/domain/text';
import { choice } from '../../../shared/lib/validation';
import { filled } from './fields';

export const phoneStepSchema = z.object({
  phone: z.string().min(8, text.validation.required('um WhatsApp válido')),
});

export type PhoneStepFormValues = z.infer<typeof phoneStepSchema>;

export const signupFormSchema = z
  .object({
    name: z.string().min(1, text.validation.required('o nome completo')),
    baptized: choice(Object.keys(YES_NO_LABELS), 'Selecione uma opção'),
    baptismChurch: z.string(),
    previousChurch: z.string().refine(filled, text.validation.required('a igreja que você frequentava')),
    conversionTestimony: z.string().min(1, text.validation.required('sua experiência de conversão')),
    maritalStatus: choice(Object.keys(MARITAL_STATUS_LABELS), 'Selecione o estado civil'),
    maritalStatusStory: z.string(),
  })
  .refine((values) => values.baptized !== 'yes' || filled(values.baptismChurch), {
    message: text.validation.required(BAPTISM_CHURCH),
    path: ['baptismChurch'],
    when: () => true,
  })
  .refine(
    (values) => values.maritalStatus === '' || values.maritalStatus === 'single' || filled(values.maritalStatusStory),
    {
      message: text.validation.required('a história do seu relacionamento'),
      path: ['maritalStatusStory'],
      when: () => true,
    },
  );
