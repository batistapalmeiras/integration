// Libs
import { InfoBox, Typography } from 'bp-kit';
import { CheckCircle2 } from 'lucide-react';

export function UpdateDone() {
  return (
    <>
      <InfoBox variant="success" icon={CheckCircle2}>
        Cadastro atualizado com sucesso!
      </InfoBox>
      <Typography type="p">Obrigado por manter seus dados em dia. Deus te abençoe!</Typography>
    </>
  );
}
