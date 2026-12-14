// Libs
import { theme } from 'bp-kit';
// Local
import { MemberGrouping } from '../../../shared/domain/couples';
import { MemberFilters, MemberSort } from './types';

export const NO_MEMBER_FILTERS: MemberFilters = {
  status: [],
  entryType: [],
  gender: [],
  maritalStatus: [],
  ageGroup: [],
  flag: [],
  missing: [],
  registration: [],
  neighborhood: [],
};

export const DEFAULT_MEMBER_FILTERS: MemberFilters = {
  ...NO_MEMBER_FILTERS,
  status: ['active'],
  registration: ['pending'],
};

export const FILTERS_BY_GROUPING: Record<MemberGrouping, (keyof MemberFilters)[]> = {
  individual: [
    'status',
    'flag',
    'missing',
    'entryType',
    'gender',
    'maritalStatus',
    'ageGroup',
    'registration',
    'neighborhood',
  ],
  couple: ['status', 'flag'],
};

export const MEMBER_SORT_OPTIONS: { value: MemberSort; label: string }[] = [
  { value: 'name_asc', label: 'Nome (A–Z)' },
  { value: 'name_desc', label: 'Nome (Z–A)' },
];

export const MAP_UNAVAILABLE = {
  'missing-key': 'Mapa indisponível: falta configurar a chave do Google Maps (VITE_GOOGLE_MAPS_API_KEY).',
  error: 'Não foi possível carregar o mapa. Atualize a página para tentar de novo.',
};

export const CHURCH_NAME = 'Igreja Batista Central no Palmeiras';

export const CHURCH_POSITION = { lat: -19.9667318, lng: -43.9815418 };

export const INITIAL_ZOOM = 14;

export const SELECTED_ZOOM = 15;

export const MAX_ZOOM = 18;

export const CHURCH_Z_INDEX = 1000;

export const MIN_RADIUS = 20;

export const EXTRA_RADIUS = 14;

export const SHADOW_PADDING = 8;

export const FONT_FAMILY = theme.typography.fontFamily.replaceAll('"', "'");
