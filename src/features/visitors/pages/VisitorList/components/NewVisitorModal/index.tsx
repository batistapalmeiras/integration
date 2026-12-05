// Libs
import { Button, ModalTitle } from 'bp-kit';
import { Save } from 'lucide-react';
// Local
import { VisitorForm, VisitorFormActions } from '../../../../components/VisitorForm';
import { Intro } from '../../styles/NewVisitorModal';
import { ExistingPersonModal } from './ExistingPersonModal';
import { useNewVisitorForm } from './useNewVisitorForm';

interface INewVisitorModalProps {
  close: () => void;
}

export function NewVisitorModal({ close }: INewVisitorModalProps) {
  const { control, submit, isSubmitting, toast, existing, dismissExisting, openExisting, reactivateExisting } =
    useNewVisitorForm(close);

  if (existing) {
    return (
      <ExistingPersonModal
        person={existing}
        close={dismissExisting}
        onOpen={openExisting}
        onReactivate={reactivateExisting}
      />
    );
  }

  return (
    <>
      <ModalTitle onClose={close}>Novo visitante</ModalTitle>
      <Intro type="p">Informe os dados de contato de quem visitou a igreja.</Intro>

      <VisitorForm control={control} onSubmit={submit}>
        <VisitorFormActions>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            <Save size={16} />
            Salvar
          </Button>
        </VisitorFormActions>
      </VisitorForm>
      {toast}
    </>
  );
}
