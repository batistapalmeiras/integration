// Components
import { Avatar, LIST_AVATAR_SIZE } from '../../../shared/components/Avatar';
// Local
import { ministryIconFor } from './ministryIcons';

export function ministryTile(name: string, size = LIST_AVATAR_SIZE) {
  const Icon = ministryIconFor(name);
  return <Avatar name={name} size={size} icon={<Icon size={size / 2} aria-hidden="true" />} />;
}

export const smallGroupTile = (name: string) => <Avatar name={name} size={LIST_AVATAR_SIZE} minLetters={2} />;
