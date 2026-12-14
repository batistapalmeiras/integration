// Local
import { MemberPhotoFiles } from '../../../shared/domain/memberPhotos';
import { centeredFrame, frameCrop } from '../../../shared/lib/photoFrame';
import { loadImage, scaledJpeg, squareJpeg } from '../../../shared/lib/squareImage';
import { uploadSubmittedPhoto } from '../../../shared/repositories/memberPhotos';
import { CROP_VIEWPORT, ORIGINAL_MAX_SIDE, PHOTO_READ_ERROR, PHOTO_SIZE, THUMB_SIZE } from '../model/constants';
import { ChosenPhoto, PickedPhoto } from '../model/types';

export async function openPhoto(url: string): Promise<PickedPhoto> {
  const image = await loadImage(url);
  return { url, image, frame: centeredFrame(image.naturalWidth, image.naturalHeight, CROP_VIEWPORT) };
}

export async function preparePhotoFiles(photo: PickedPhoto): Promise<Required<MemberPhotoFiles>> {
  const crop = frameCrop(photo.frame);

  const [full, thumb, original] = await Promise.all([
    squareJpeg(photo.image, PHOTO_SIZE, crop),
    squareJpeg(photo.image, THUMB_SIZE, crop),
    scaledJpeg(photo.image, ORIGINAL_MAX_SIDE),
  ]);

  return { photo: full, thumb, original };
}

const dataUrlOf = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () =>
      typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error(PHOTO_READ_ERROR));

    reader.onerror = () => reject(new Error(PHOTO_READ_ERROR));
    reader.readAsDataURL(blob);
  });

export async function choosePhoto(file: File): Promise<ChosenPhoto> {
  const url = URL.createObjectURL(file);

  try {
    const { image } = await openPhoto(url);
    const source = await dataUrlOf(await scaledJpeg(image, ORIGINAL_MAX_SIDE));
    const reduced = await loadImage(source);
    return { source, frame: centeredFrame(reduced.naturalWidth, reduced.naturalHeight, CROP_VIEWPORT) };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function uploadChosenPhoto(photo: ChosenPhoto): Promise<string> {
  const image = await loadImage(photo.source);
  return uploadSubmittedPhoto(await preparePhotoFiles({ url: photo.source, image, frame: photo.frame }));
}
