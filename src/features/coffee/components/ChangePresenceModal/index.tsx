// Libs
import { Button, ModalTitle, Typography } from 'bp-kit';
import { Check, Eraser, X } from 'lucide-react';
// Local
import { PRESENCE_LABELS } from '../../model/constants';
import { PresenceChoice, AttendeeRow  } from '../../model/types';
import { PresenceChoices } from '../../styles/ChangePresenceModal';

interface IChangePresenceModalProps {
  attendance: AttendeeRow;
  close: () => void;
  onMark: (attendance: AttendeeRow, presence: PresenceChoice) => void;
  onClear: (attendance: AttendeeRow) => void;
}

export function ChangePresenceModal({ attendance, close, onMark, onClear }: IChangePresenceModalProps) {
  const choose = (presence: PresenceChoice) => {
    close();
    onMark(attendance, presence);
  };

  const clear = () => {
    close();
    onClear(attendance);
  };

  return (
    <>
      <ModalTitle onClose={close}>Mudar a presença de {attendance.person.name}</ModalTitle>
      <Typography type="p">
        Hoje está marcado como <strong>{PRESENCE_LABELS[attendance.presence ?? 'came']}</strong>. Escolha a resposta
        certa.
      </Typography>

      <PresenceChoices>
        <Button type="button" variant="secondary" disabled={attendance.presence === 'came'} onClick={() => choose('came')}>
          <Check size={16} />
          Veio
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={attendance.presence === 'missed'}
          onClick={() => choose('missed')}
        >
          <X size={16} />
          Faltou
        </Button>
        <Button type="button" variant="secondary" onClick={clear}>
          <Eraser size={16} />
          Desmarcar
        </Button>
      </PresenceChoices>
    </>
  );
}
