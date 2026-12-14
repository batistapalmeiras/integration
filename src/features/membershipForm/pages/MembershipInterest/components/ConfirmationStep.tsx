// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, InfoBox, Typography } from 'bp-kit';
import { CheckCircle2 } from 'lucide-react';
// Local
import { hasCompletedLessons } from '../../../../../shared/domain/membership';
import { lessonsLabel } from '../../../../../shared/domain/lessonMakeups';
import { MembershipEligibility } from '../../../../../shared/domain/publicMembership';
import { AppRoute } from '../../../../../routes/paths';
import { useMakeupPending } from '../../../hooks/useMakeupPending';

interface IConfirmationStepProps {
  eligibility: MembershipEligibility | null;
}

export function ConfirmationStep({ eligibility }: IConfirmationStepProps) {
  const pending = !!eligibility && !hasCompletedLessons(eligibility.lessonsAttended, eligibility.lessonsTotal);
  const navigate = useNavigate();
  const makeup = useMakeupPending(pending);
  const missingCount = eligibility ? eligibility.lessonsTotal - eligibility.lessonsAttended : 0;

  return (
    <>
      <InfoBox variant="success" icon={CheckCircle2}>
        Recebemos sua ficha de interesse em se tornar membro da nossa igreja.
      </InfoBox>

      <Typography type="p">Agora, é necessário aguardar a próxima reunião do Conselho Administrativo.</Typography>

      {pending && (
        <>
          <Typography type="p">
            <strong>O que falta:</strong>
          </Typography>
          <Typography type="p">Você precisa concluir todas as aulas da Classe de Integração.</Typography>
          <Typography type="p">
            Você participou de {eligibility!.lessonsAttended} das {eligibility!.lessonsTotal} aulas.{' '}
            {missingCount === 1 ? 'A aula que perdeu deverá ser reposta' : 'As aulas que perdeu deverão ser repostas'},
            e nossa equipe entrará em contato para orientar você.
          </Typography>
          <Typography type="p">A reposição é obrigatória para a conclusão do processo do Conselho.</Typography>

          {makeup && makeup.lessonNumbers.length > 0 && (
            <>
              <Typography type="p">
                <strong>Para repor:</strong>{' '}
                {lessonsLabel(makeup.lessonNumbers)}
              </Typography>
              <Button type="button" variant="primary" size="lg" fullWidth onClick={() => navigate(AppRoute.MakeupAttendance)}>
                Fazer a reposição agora
              </Button>
            </>
          )}

          {makeup?.unavailableReason && <Typography type="p">{makeup.unavailableReason}</Typography>}
        </>
      )}
    </>
  );
}
