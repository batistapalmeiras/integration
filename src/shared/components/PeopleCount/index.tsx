// Libs
import { Users } from 'lucide-react';
// Local
import { CountBadge } from '../CountBadge';

interface IPeopleCountProps {
  count: number;
}

export function PeopleCount({ count }: IPeopleCountProps) {
  return <CountBadge icon={Users} count={count} singular="pessoa" plural="pessoas" />;
}
