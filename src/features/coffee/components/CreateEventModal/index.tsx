// React
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { Button, DatePicker, Form, ModalTitle, text, useToast } from 'bp-kit';
import { Save, Trash2 } from 'lucide-react';
import { z } from 'zod';
// Components
import { ConfirmDialog } from '../../../../shared/components/ConfirmDialog';
// Local
import { formatDate } from '../../../../shared/domain/dates';
import { useAsyncAction } from '../../../../shared/lib/useAsyncAction';
import { FormButtons } from '../../styles/CreateEventModal';

const schema = z.object({ eventDate: z.string().min(1, text.validation.required('a data')) });
type FormValues = z.infer<typeof schema>;

interface ICreateEventModalProps {
  close: () => void;
  onCreate: (eventDate: string) => Promise<void>;
  onDelete?: () => Promise<void>;
  initialDate?: string;
}

export function CreateEventModal({ close, onCreate, onDelete, initialDate }: ICreateEventModalProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const { show: showToast, toast } = useToast();
  const { run, running: deleting } = useAsyncAction(showToast);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { eventDate: initialDate ?? '' } });

  const submit = handleSubmit((values) =>
    run(async () => {
      await onCreate(values.eventDate);
      close();
    }),
  );

  const confirmDelete = () =>
    run(async () => {
      await onDelete?.();
      close();
    });

  if (confirmingDelete) {
    return (
      <>
        <ConfirmDialog
          title="Cancelar café?"
          message={`O café agendado para ${initialDate ? formatDate(initialDate) : ''} será removido, junto com as confirmações de presença já registradas. As pessoas continuam aguardando um novo café ser agendado. Essa ação não pode ser desfeita.`}
          confirmLabel="Cancelar"
          icon={<Trash2 size={16} />}
          loading={deleting}
          loadingText="Cancelando..."
          onConfirm={confirmDelete}
          onClose={close}
          onBack={() => setConfirmingDelete(false)}
        />
        {toast}
      </>
    );
  }

  return (
    <>
      <ModalTitle onClose={close}>{initialDate ? 'Editar café de boas-vindas' : 'Novo café de boas-vindas'}</ModalTitle>
      <Form onSubmit={submit}>
        <DatePicker
          label="Data"
          control={control}
          name="eventDate"
          isDateDisabled={(date) => date.getDay() !== 0}
          calendar
        />

        <FormButtons>
          <Button type="submit" variant="primary" loading={isSubmitting} disabled={!!initialDate && !isDirty}>
            <Save size={16} />
            {initialDate ? 'Salvar' : 'Criar'}
          </Button>
          {onDelete && (
            <Button type="button" variant="danger" onClick={() => setConfirmingDelete(true)}>
              <Trash2 size={16} />
              Cancelar
            </Button>
          )}
        </FormButtons>
      </Form>
      {toast}
    </>
  );
}
