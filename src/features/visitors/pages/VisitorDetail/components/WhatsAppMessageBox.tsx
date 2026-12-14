// React
import { useState } from 'react';
// Libs
import { Button, Card, RawTextarea } from 'bp-kit';
import { Send } from 'lucide-react';
// Local
import { buildWhatsAppLink } from '../../../../../shared/domain/whatsapp';
import { Person } from '../../../model/types';
import { FormActions } from '../../../../../shared/components/FormLayout';

interface IWhatsAppMessageBoxProps {
  person: Person;
  defaultMessage: string;
  buttonLabel?: string;
  onOpen?: () => void;
  bare?: boolean;
  disabled?: boolean;
  rows?: number;
}

export function WhatsAppMessageBox({
  person,
  defaultMessage,
  buttonLabel = 'Abrir WhatsApp',
  onOpen,
  bare,
  disabled,
  rows = 6,
}: IWhatsAppMessageBoxProps) {
  const [message, setMessage] = useState(defaultMessage);

  const phone = person.phone;

  const openWhatsApp = () => {
    if (!phone) return;
    window.open(buildWhatsAppLink(phone, message), '_blank', 'noopener,noreferrer');
    onOpen?.();
  };

  const content = (
    <>
      <RawTextarea
        label="Mensagem"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={rows}
        disabled={disabled}
      />
      <FormActions>
        <Button type="button" variant="primary" onClick={openWhatsApp} disabled={disabled || !phone}>
          <Send size={16} />
          {buttonLabel}
        </Button>
      </FormActions>
    </>
  );

  return bare ? content : <Card>{content}</Card>;
}
