// Libs
import { Button, Form, PasswordFields } from 'bp-kit';
import { Save } from 'lucide-react';
// Components
import { FormContent } from '../../../../shared/components/FormLayout';
import { PageHeader } from '../../../../shared/components/PageHeader';
// Local
import { useForcedChange } from '../../hooks/useForcedChange';

interface IForcedChangePasswordPageProps {
  onDone: () => void;
}

export function ForcedChangePasswordPage({ onDone }: IForcedChangePasswordPageProps) {
  const { control, submit, isSubmitting } = useForcedChange(onDone);

  return (
    <FormContent>
      <PageHeader title="Troque sua senha" subtitle="Por segurança, defina uma senha só sua antes de continuar." />
      <Form onSubmit={submit}>
        <PasswordFields control={control} />
        <Button type="submit" variant="primary" size="lg" fullWidth loading={isSubmitting}>
          <Save size={16} />
          Salvar e continuar
        </Button>
      </Form>
    </FormContent>
  );
}
