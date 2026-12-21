export const PROFESSION_FILTER_LABELS = { unspecified: 'Sem profissão' } as const;

export type ProfessionFilter = keyof typeof PROFESSION_FILTER_LABELS;

export const isProfessionUnspecified = (profession: string | null): boolean => !profession || profession === 'other';
