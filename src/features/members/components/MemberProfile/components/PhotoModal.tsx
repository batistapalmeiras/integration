// React
import { ChangeEvent, useEffect, useRef, useState } from 'react';
// Libs
import { Button, firstNameOf, ModalActions, ModalTitle, Typography, useToast, YesNoPrompt } from 'bp-kit';
import { Crop, Save, Trash2, Upload } from 'lucide-react';
// Components
import { ConfirmDialog } from '../../../../../shared/components/ConfirmDialog';
import { MemberPhoto } from '../../../../../shared/components/MemberPhoto';
// Local
import {
  openPhoto,
  PHOTO_READ_ERROR,
  PhotoCropper,
  PickedPhoto as SharedPickedPhoto,
  preparePhotoFiles,
} from '../../../../memberPhoto';
import { errorMessage } from '../../../../../shared/lib/queryCache';
import { usePhotoActions } from '../../../hooks/usePhotoActions';
import { Relative } from '../../../../../shared/domain/family';
import { MemberPhotoFiles, PhotoOwner } from '../../../../../shared/domain/memberPhotos';
import { HiddenFileInput, PhotoActions, PhotoPreview } from '../../../styles/PhotoModal';

const PREVIEW_SIZE = 240;

interface IPhotoModalProps {
  personId: string;
  photoUrl: string | null;
  photo: PhotoOwner | null;
  spouse: Pick<Relative, 'id' | 'name'> | null;
  close: () => void;
}

interface PickedPhoto extends SharedPickedPhoto {
  isNew: boolean;
}

export function PhotoModal({ personId, photoUrl, photo: currentPhoto, spouse, close }: IPhotoModalProps) {
  const { show: showToast, toast } = useToast();
  const { originalUrlOf, hasPhoto, savePhoto, removePhoto, refresh } = usePhotoActions();
  const inputRef = useRef<HTMLInputElement>(null);
  const [saving, setSaving] = useState(false);
  const [confirmingRemove, setConfirmingRemove] = useState(false);
  const [picked, setPicked] = useState<PickedPhoto | null>(null);

  const [spouseOffer, setSpouseOffer] = useState<{
    files: MemberPhotoFiles;
    previewUrl: string;
    replacing: boolean;
  } | null>(null);

  const offerPreview = spouseOffer?.previewUrl;

  useEffect(
    () => () => {
      if (offerPreview) URL.revokeObjectURL(offerPreview);
    },
    [offerPreview],
  );

  const pickedUrl = picked?.url;

  useEffect(
    () => () => {
      if (pickedUrl?.startsWith('blob:')) URL.revokeObjectURL(pickedUrl);
    },
    [pickedUrl],
  );

  const run = async (action: () => Promise<void>, failure: string) => {
    setSaving(true);

    try {
      await action();
      await refresh(personId);
      close();
    } catch (e) {
      setSaving(false);
      showToast(errorMessage(e) ?? failure);
    }
  };

  const openFile = async (file: File) => {
    const url = URL.createObjectURL(file);

    try {
      setPicked({ ...(await openPhoto(url)), isNew: true });
    } catch (e) {
      URL.revokeObjectURL(url);
      showToast(errorMessage(e) ?? PHOTO_READ_ERROR);
    }
  };

  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) void openFile(file);
  };

  const choosing = !picked && !spouseOffer && !confirmingRemove && !saving;

  useEffect(() => {
    if (!choosing) return undefined;

    const paste = (event: ClipboardEvent) => {
      const file = Array.from(event.clipboardData?.files ?? []).find((item) => item.type.startsWith('image/'));
      if (!file) return;
      event.preventDefault();
      void openFile(file);
    };

    window.addEventListener('paste', paste);
    return () => window.removeEventListener('paste', paste);
  });

  const editCurrent = async () => {
    setSaving(true);

    try {
      const url = (currentPhoto ? await originalUrlOf(currentPhoto) : null) ?? photoUrl;
      if (!url) return;
      setPicked({ ...(await openPhoto(url)), isNew: false });
    } catch (e) {
      showToast(errorMessage(e) ?? 'Não foi possível abrir a foto.');
    } finally {
      setSaving(false);
    }
  };

  const save = async (photo: PickedPhoto) => {
    setSaving(true);

    try {
      const { photo: full, thumb, original } = await preparePhotoFiles(photo);
      const keepsOriginal = !photo.isNew && currentPhoto?.folder === personId;
      await savePhoto(personId, { photo: full, thumb, original: keepsOriginal ? undefined : original });

      if (!spouse) {
        close();
        return;
      }

      const replacing = await hasPhoto(spouse.id);
      setPicked(null);
      setSpouseOffer({ files: { photo: full, thumb, original }, previewUrl: URL.createObjectURL(full), replacing });
      setSaving(false);
    } catch (e) {
      setSaving(false);
      showToast(errorMessage(e) ?? 'Não foi possível enviar a foto.');
    }
  };

  const shareWithSpouse = (files: MemberPhotoFiles) =>
    spouse &&
    run(async () => {
      await savePhoto(spouse.id, files);
    }, `Não foi possível salvar a foto de ${spouse.name}.`);

  if (spouse && spouseOffer) {
    return (
      <>
        <ModalTitle onClose={close}>Foto salva</ModalTitle>
        <PhotoPreview>
          <MemberPhoto url={spouseOffer.previewUrl} size={PREVIEW_SIZE} />
        </PhotoPreview>
        <YesNoPrompt
          label="Usar essa foto também para o cônjuge?"
          subject={spouse.name}
          disabled={saving}
          yesLabel={`Sim, usar para ${firstNameOf(spouse.name)}`}
          noLabel="Não"
          onChange={(share) => (share ? shareWithSpouse(spouseOffer.files) : close())}
        />
        {spouseOffer.replacing && (
          <Typography type="p">A foto atual de {firstNameOf(spouse.name)} será substituída.</Typography>
        )}
        {toast}
      </>
    );
  }

  if (picked) {
    return (
      <>
        <ModalTitle onClose={close}>Posicionar foto</ModalTitle>
        <Typography type="p">Arraste a foto e use o zoom para deixar o rosto no centro do círculo.</Typography>
        <PhotoCropper
          url={picked.url}
          frame={picked.frame}
          onChange={(frame) => setPicked((current) => current && { ...current, frame })}
        />
        <ModalActions>
          <Button type="button" variant="primary" loading={saving} onClick={() => save(picked)}>
            <Save size={16} />
            Salvar foto
          </Button>
          <Button type="button" variant="secondary" disabled={saving} onClick={() => setPicked(null)}>
            Voltar
          </Button>
        </ModalActions>
        {toast}
      </>
    );
  }

  if (confirmingRemove) {
    return (
      <>
        <ConfirmDialog
          title="Remover foto?"
          message="A foto será apagada. Essa ação não pode ser desfeita."
          confirmLabel="Remover foto"
          icon={<Trash2 size={16} />}
          loading={saving}
          loadingText="Removendo..."
          onConfirm={() =>
            run(
              () => removePhoto({ personId, folder: currentPhoto?.folder ?? personId }),
              'Não foi possível remover a foto.',
            )
          }
          onClose={close}
          onBack={() => setConfirmingRemove(false)}
        />
        {toast}
      </>
    );
  }

  return (
    <>
      <ModalTitle onClose={close}>Foto</ModalTitle>
      <PhotoPreview>
        <MemberPhoto url={photoUrl} size={PREVIEW_SIZE} />
      </PhotoPreview>
      <HiddenFileInput ref={inputRef} type="file" accept="image/*" onChange={pick} />
      {photoUrl ? (
        <PhotoActions>
          <Button type="button" variant="secondary" disabled={saving} onClick={editCurrent}>
            <Crop size={16} />
            Editar
          </Button>
          <Button type="button" variant="secondary" disabled={saving} onClick={() => inputRef.current?.click()}>
            <Upload size={16} />
            Trocar
          </Button>
          <Button type="button" variant="danger" disabled={saving} onClick={() => setConfirmingRemove(true)}>
            <Trash2 size={16} />
            Remover
          </Button>
        </PhotoActions>
      ) : (
        <ModalActions>
          <Button type="button" variant="primary" onClick={() => inputRef.current?.click()}>
            <Upload size={16} />
            Enviar foto
          </Button>
        </ModalActions>
      )}
      {toast}
    </>
  );
}
