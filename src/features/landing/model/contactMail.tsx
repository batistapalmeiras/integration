// Local
import { CHURCH_EMAIL, CONTACT_SUBJECT } from './constants';
import { ContactValues } from './schemas';

export function contactMailUrl({ name, email, phone, message }: ContactValues): string {
  const signature = [name, email, phone].filter(Boolean).join('\n');
  const body = `${message}\n\n${signature}`;

  return `mailto:${CHURCH_EMAIL}?subject=${encodeURIComponent(CONTACT_SUBJECT)}&body=${encodeURIComponent(body)}`;
}
