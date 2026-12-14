// Libs
import { ProfilePage as SharedProfilePage, useAuthCtx } from 'bp-kit';
// Local
import { ROLE_LABELS, UserRole } from '../../../../../shared/types/enums';

export function AccountForm() {
  const { user } = useAuthCtx();

  return (
    <SharedProfilePage roleLabel={user ? ROLE_LABELS[user.role as UserRole] : undefined} back={false} />
  );
}
