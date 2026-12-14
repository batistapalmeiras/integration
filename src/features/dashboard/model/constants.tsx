// Local
import { NAV_ITEMS } from '../../../routes/navigation';
import { visitorsPath } from '../../../routes/visitorsPath';
import { FunnelStage } from './types';

export const TWO_COLUMNS_FROM = '960px';

export const AGENDA_TITLE = 'Próximos dias';

export const MAKEUP_NOTES_LIMIT = 3;

export const NEW_PEOPLE_WINDOW_DAYS = 7;

export const LABEL_CHAR_WIDTH = 6.5;

export const CARD_CHROME_WIDTH = 96;

export const INTEGRATION_FUNNEL: FunnelStage[] = [
  { status: 'initial_contact', path: visitorsPath({ status: ['initial_contact'] }) },
  { status: 'retry_contact', path: visitorsPath({ status: ['retry_contact'] }) },
  { status: 'welcome_coffee', path: NAV_ITEMS.coffee.path },
  { status: 'pending_signup', path: NAV_ITEMS.coffee.path },
  { status: 'integration', path: NAV_ITEMS.classes.path },
  { status: 'membership_pending', path: NAV_ITEMS.membership.path },
];
