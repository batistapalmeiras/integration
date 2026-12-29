// Libs
import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Informe seu nome'),
  email: z.union([z.literal(''), z.email('Informe um e-mail válido')]),
  phone: z.string(),
  message: z.string().trim().min(1, 'Escreva sua mensagem'),
});

export type ContactValues = z.infer<typeof contactSchema>;
