// Local
import { MemberPhotoFiles, PhotoOwner } from '../../../shared/domain/memberPhotos';
import { invalidateQueries } from '../../../shared/lib/queryCache';
import {
  memberPhotoOwner,
  memberPhotoUrls,
  removeMemberPhoto,
  saveMemberPhoto,
} from '../../../shared/repositories/memberPhotos';

const refreshPhotos = (personId: string) =>
  invalidateQueries(
    (key) =>
      (key[0] === 'people' && (key[1] === 'members' || key[1] === 'member-photos')) ||
      (key[0] === 'person' && key[1] === personId),
  );

export function usePhotoActions() {
  const originalUrlOf = async (owner: PhotoOwner): Promise<string | null> =>
    (await memberPhotoUrls([owner], ['original'])).original[owner.personId] ?? null;

  const hasPhoto = async (personId: string) => (await memberPhotoOwner(personId)) !== null;

  const savePhoto = async (personId: string, files: MemberPhotoFiles) => {
    await saveMemberPhoto(personId, files);
    await refreshPhotos(personId);
  };

  const removePhoto = (owner: Pick<PhotoOwner, 'personId' | 'folder'>) => removeMemberPhoto(owner);

  return { originalUrlOf, hasPhoto, savePhoto, removePhoto, refresh: refreshPhotos };
}
