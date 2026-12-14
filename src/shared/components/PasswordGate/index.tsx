// Libs
import { Button, Empty, Skeleton } from 'bp-kit';
// Local
import { ForcedChangePasswordPage } from '../../../features/access/pages/ChangePassword';
import { Layout } from '../Layout';
import { useMustChangePassword } from './useMustChangePassword';

interface IPasswordGateProps {
  children: React.ReactNode;
}

export function PasswordGate({ children }: IPasswordGateProps) {
  const { mustChange, loading, failed, recheck } = useMustChangePassword();

  if (loading) return <Skeleton $h="320px" />;
  if (failed) {
    return (
      <Layout>
        <Empty title="Não foi possível verificar sua conta" description="Confira sua conexão e tente novamente." />
        <Button type="button" variant="primary" onClick={recheck}>
          Tentar novamente
        </Button>
      </Layout>
    );
  }
  if (mustChange) {
    return (
      <Layout>
        <ForcedChangePasswordPage onDone={recheck} />
      </Layout>
    );
  }
  return <>{children}</>;
}
