// React
import { useState } from 'react';
// Libs
import { Button, Checkbox, ModalActions, Typography } from 'bp-kit';
import { Check } from 'lucide-react';
// Local
import { FlagRecipient } from '../../../model/types';
import { RelativeList } from '../../../styles/FlagShareChecklist';

interface IFlagShareChecklistProps {
  question: string;
  confirmLabel: string;
  recipients: FlagRecipient[];
  busy: boolean;
  onConfirm: (selected: FlagRecipient[]) => void;
  onSkip: () => void;
}

export function FlagShareChecklist({
  question,
  confirmLabel,
  recipients,
  busy,
  onConfirm,
  onSkip,
}: IFlagShareChecklistProps) {
  const [selectedIds, setSelectedIds] = useState(() => recipients.map((recipient) => recipient.id));

  const toggle = (id: string) =>
    setSelectedIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  return (
    <>
      <Typography type="p">{question}</Typography>
      <RelativeList>
        {recipients.map((recipient) => (
          <Checkbox
            key={recipient.id}
            label={recipient.name}
            checked={selectedIds.includes(recipient.id)}
            disabled={busy}
            onChange={() => toggle(recipient.id)}
          />
        ))}
      </RelativeList>
      <ModalActions>
        <Button
          type="button"
          variant="primary"
          loading={busy}
          disabled={selectedIds.length === 0}
          onClick={() => onConfirm(recipients.filter((recipient) => selectedIds.includes(recipient.id)))}
        >
          <Check size={16} />
          {confirmLabel}
        </Button>
        <Button type="button" variant="secondary" disabled={busy} onClick={onSkip}>
          Não
        </Button>
      </ModalActions>
    </>
  );
}
