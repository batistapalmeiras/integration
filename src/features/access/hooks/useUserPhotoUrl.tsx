// Libs
import { useAuthCtx } from 'bp-kit';
// Local
import { usePersonPhotoUrl } from '../../../shared/queries/memberPhotos';
import { useOwnPersonId } from '../../../shared/queries/person';
import { hasRole, MEMBER_RECORD_ROLES } from '../../../shared/types/enums';

export function useUserPhotoUrl(): string | null {
  const { user } = useAuthCtx();
  const canSeePhotos = hasRole(user?.role, MEMBER_RECORD_ROLES);
  const personId = useOwnPersonId(user?.id ?? '', canSeePhotos).data ?? '';
  return usePersonPhotoUrl(personId, canSeePhotos).data ?? null;
}
