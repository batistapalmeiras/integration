// Libs
import { InfoBox, Typography } from 'bp-kit';
import { CheckCircle2 } from 'lucide-react';

export function AlreadyUpdated() {
  return (
    <>
      <InfoBox variant="success" icon={CheckCircle2}>
        Seus dados já foram atualizados.
      </InfoBox>
      <Typography type="p">Você já fez a atualização cadastral, então não precisa fazer de novo. Obrigado!</Typography>
    </>
  );
}
