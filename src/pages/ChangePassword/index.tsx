// Libs
import { Button, Form, PasswordFields, useAuthCtx, usePasswordForm } from 'bp-kit';
import { Save } from 'lucide-react';
// Components
import { PageHeader } from '../../components/PageHeader';
// Local
import { FormContent } from '../../components/FormLayout';
import { clearMustChangePassword } from '../../repositories/profiles';

interface IForcedChangePasswordPageProps {
  onDone: () => void;
}

export function ForcedChangePasswordPage({ onDone }: IForcedChangePasswordPageProps) {
  const { user } = useAuthCtx();
  const { control, submit, isSubmitting } = usePasswordForm(async () => {
    if (user) {
      try {
        await clearMustChangePassword(user.id);
      } catch {
        return 'Senha alterada, mas não foi possível concluir. Tente novamente.';
      }
    }
    onDone();
  });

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
