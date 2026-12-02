// Libs
import { Button, ModalActions, ModalTitle, Typography } from 'bp-kit';

interface Props {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmDialog({ title, message, confirmLabel, onConfirm, onClose }: Props) {
  return (
    <>
      <ModalTitle onClose={onClose}>{title}</ModalTitle>
      <Typography type="p">{message}</Typography>
      <ModalActions>
        <Button type="button" variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={onClose}>
          Voltar
        </Button>
      </ModalActions>
    </>
  );
}
