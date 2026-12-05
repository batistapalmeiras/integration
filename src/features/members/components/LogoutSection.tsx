// Libs
import { Button } from 'bp-kit';
import { LogOut } from 'lucide-react';
// Local
import { useLogout } from '../../access';
import { Section } from '../styles/LogoutSection';

export function LogoutSection() {
  const logout = useLogout();

  return (
    <Section aria-label="Sessão">
      <Button variant="secondary" size="lg" fullWidth onClick={logout}>
        <LogOut size={16} />
        Sair da conta
      </Button>
    </Section>
  );
}
