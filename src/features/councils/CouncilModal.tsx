// React
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { Button, DatePicker, Form, ModalActions, ModalTitle, text, useToast } from 'bp-kit';
import { Save, Trash2 } from 'lucide-react';
import { z } from 'zod';
// Components
import { ConfirmDialog } from '../../components/ConfirmDialog';
// Local
import { Council } from '../../domain/councils';
import { formatDate, todayKey } from '../../domain/dates';
import { errorMessage, invalidateQueries } from '../../lib/queryCache';
import { useAsyncAction } from '../../lib/useAsyncAction';
import { queryKeys } from '../../lib/queryKeys';
import { createCouncil, deleteCouncil, updateCouncil } from '../../repositories/councils';

const schema = z.object({ meetingDate: z.string().min(1, text.validation.required('a data')) });
type FormValues = z.infer<typeof schema>;

interface Props {
  council?: Council;
  close: () => void;
  onDeleted?: () => void;
}

const refreshCouncils = () =>
  Promise.all([
    invalidateQueries(queryKeys.councils),
    invalidateQueries((key) => key[0] === 'person' && key[2] === 'member-page'),
  ]);

export function CouncilModal({ council, close, onDeleted }: Props) {
  const { show: showToast, toast } = useToast();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const { run: runDelete, running: deleting } = useAsyncAction(
    showToast,
    'Não foi possível excluir o Conselho Administrativo.',
  );
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { meetingDate: council?.meetingDate ?? todayKey() },
  });

  const submit = handleSubmit(async (values) => {
    try {
      if (council) await updateCouncil(council.id, values.meetingDate);
      else await createCouncil(values.meetingDate);
      await refreshCouncils();
      close();
    } catch (e) {
      showToast(errorMessage(e) ?? 'Não foi possível salvar o Conselho Administrativo.');
    }
  });

  const remove = () =>
    runDelete(async () => {
      if (!council) return;
      await deleteCouncil(council.id);
      await refreshCouncils();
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
