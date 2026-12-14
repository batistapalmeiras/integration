export interface MemberPhotoFiles {
  photo: Blob;
  thumb: Blob;
  original?: Blob;
}

export interface PhotoOwner {
  personId: string;
  folder: string;
  version: string;
}

export const photoOwnerOf = (
  personId: string,
  profile: { photo_updated_at: string | null; photo_folder: string | null } | null,
): PhotoOwner | null =>
  profile?.photo_updated_at
    ? { personId, folder: profile.photo_folder ?? personId, version: profile.photo_updated_at }
    : null;

export const photoOwnersOf = (rows: { photo: PhotoOwner | null }[]): PhotoOwner[] =>
  rows.flatMap((row) => (row.photo ? [row.photo] : []));
