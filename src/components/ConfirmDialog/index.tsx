// React
import { ReactNode } from 'react';
// Libs
import { Button, ModalActions, ModalTitle, Typography } from 'bp-kit';

interface Props {
  title: string;
  message: ReactNode;
  confirmLabel: string;
  icon?: ReactNode;
  loading?: boolean;
  loadingText?: string;
  onConfirm: () => void;
  onClose: () => void;
  onBack?: () => void;
}

export function ConfirmDialog({ title, message, confirmLabel, icon, loading, loadingText, onConfirm, onClose, onBack }: Props) {
  return (
    <>
      <ModalTitle onClose={onClose}>{title}</ModalTitle>
      <Typography type="p">{message}</Typography>
      <ModalActions>
        <Button type="button" variant="danger" loading={loading} loadingText={loadingText} onClick={onConfirm}>
          {icon}
          {confirmLabel}
        </Button>
        <Button type="button" variant="secondary" disabled={loading} onClick={onBack ?? onClose}>
          Voltar
        </Button>
      </ModalActions>
    </>
  );
}
