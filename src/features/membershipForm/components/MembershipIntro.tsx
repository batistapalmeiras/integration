// Libs
import { Button, Typography } from 'bp-kit';

export function MembershipIntro() {
  return (
    <Typography type="p">
      Louvamos a Deus por seu interesse em se tornar membro da Batista Palmeiras. Esta ficha existe para que você
      demonstre seu desejo de fazer parte da nossa família. Ela será analisada e aprovada pelo nosso Conselho
      Administrativo.
    </Typography>
  );
}

export function MembershipStartButton({ checking }: { checking: boolean }) {
  return (
    <Button type="submit" variant="primary" size="lg" fullWidth disabled={checking}>
      {checking ? 'Verificando...' : 'Começar'}
    </Button>
  );
}
