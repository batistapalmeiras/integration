// React
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { Button, DatePicker, Form, ModalActions, ModalTitle, useToast } from 'bp-kit';
import { Save, Trash2 } from 'lucide-react';
// Components
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog';
// Local
import { Council } from '../../../shared/domain/councils';
import { formatDate, todayKey } from '../../../shared/domain/dates';
import { errorMessage } from '../../../shared/lib/queryCache';
import { useAsyncAction } from '../../../shared/lib/useAsyncAction';
import { useActions } from '../hooks/useActions';
import { CouncilFormValues, councilSchema } from '../model/schemas';

interface ICouncilModalProps {
  council?: Council;
  close: () => void;
  onDeleted?: () => void;
}

export function CouncilModal({ council, close, onDeleted }: ICouncilModalProps) {
  const { show: showToast, toast } = useToast();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const actions = useActions(council);

  const { run: runDelete, running: deleting } = useAsyncAction(
    showToast,
    'Não foi possível excluir o Conselho Administrativo.',
  );

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = useForm<CouncilFormValues>({
    resolver: zodResolver(councilSchema),
    defaultValues: { meetingDate: council?.meetingDate ?? todayKey() },
  });

  const submit = handleSubmit(async (values) => {
    try {
      await actions.save(values.meetingDate);
      close();
    } catch (e) {
      showToast(errorMessage(e) ?? 'Não foi possível salvar o Conselho Administrativo.');
    }
  });

  const remove = () =>
    runDelete(async () => {
      await actions.remove();
      close();
      onDeleted?.();
    });

  if (council && confirmingDelete) {
    const approved = council.memberCount;
    return (
      <>
        <ConfirmDialog
          title="Excluir Conselho Administrativo?"
          message={
            <>
              O Conselho Administrativo de {formatDate(council.meetingDate)} será excluído.
              {approved > 0 &&
                ` ${approved} ${approved === 1 ? 'membro aprovado nele continua' : 'membros aprovados nele continuam'} membro, mas sem Conselho Administrativo.`}{' '}
              Essa ação não pode ser desfeita.
            </>
          }
          confirmLabel="Excluir Conselho Administrativo"
          icon={<Trash2 size={16} />}
          loading={deleting}
          loadingText="Excluindo..."
          onConfirm={remove}
          onClose={close}
          onBack={() => setConfirmingDelete(false)}
        />
        {toast}
      </>
    );
  }

  return (
    <>
      <ModalTitle onClose={close}>{council ? 'Editar Conselho Administrativo' : 'Novo Conselho'}</ModalTitle>
      <Form onSubmit={submit}>
        <DatePicker label="Data da reunião" control={control} name="meetingDate" />
        <ModalActions>
          <Button type="submit" variant="primary" loading={isSubmitting} disabled={!!council && !isDirty}>
            <Save size={16} />
            {council ? 'Salvar' : 'Criar'}
          </Button>
        </ModalActions>

        {council && (
          <Button type="button" variant="danger" fullWidth onClick={() => setConfirmingDelete(true)}>
            <Trash2 size={16} />
            Excluir Conselho Administrativo
          </Button>
        )}
      </Form>
      {toast}
    </>
  );
}
