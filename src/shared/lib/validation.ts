// Libs
import { isCompletePhone, text } from 'bp-kit';
import { z } from 'zod';

export const choice = (values: readonly string[], message: string) =>
  z.string().refine((value) => values.includes(value), message);

export const isEmail = (value: string) => z.string().email().safeParse(value.trim()).success;

export const optionalEmail = z.union([z.string().email(text.validation.emailInvalid), z.literal('')]);

export const completePhone = z.string().refine(isCompletePhone, text.validation.required('um WhatsApp válido'));
