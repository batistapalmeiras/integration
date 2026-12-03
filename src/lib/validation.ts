// Libs
import { z } from 'zod';

export const choice = (values: readonly string[], message: string) =>
  z.string().refine((value) => values.includes(value), message);
