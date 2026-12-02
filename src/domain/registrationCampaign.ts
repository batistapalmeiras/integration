export const REGISTRATION_FILTER_LABELS = { pending: 'Pendentes', confirmed: 'Confirmados' } as const;

export type RegistrationFilter = keyof typeof REGISTRATION_FILTER_LABELS;
