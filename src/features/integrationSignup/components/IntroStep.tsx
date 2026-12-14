// Libs
import { Button, InfoBox, Skeleton, Typography } from 'bp-kit';
// Local
import { formatDate } from '../../../shared/domain/dates';
import { LOAD_RETRY_MESSAGE } from '../../../shared/domain/text';
import { useActiveCohortSchedule } from '../../../shared/queries/public';
import { ConfirmationList, StepStack } from '../styles';

interface IIntroStepProps {
  onContinue: () => void;
}

export function IntroStep({ onContinue }: IIntroStepProps) {
  const { data: schedule, loading, error } = useActiveCohortSchedule();
  const hasActiveCohort = !loading && !!schedule && schedule.lesson_dates?.length > 0;

  return (
    <StepStack>
      <Typography type="p">Seja bem-vindo(a) à Igreja Batista Palmeiras!</Typography>
      <Typography type="p">
        É um privilégio ter você conosco. A Classe de Integração é o passo fundamental para quem deseja conhecer nossa
        identidade e fazer parte da nossa família.
      </Typography>

      <Typography type="h5">Informações importantes</Typography>
      <Typography type="p">
        <strong>Pré-requisito:</strong> o participante deve ser frequentador regular dos nossos cultos.
      </Typography>
      <Typography type="p">
        <strong>Duração:</strong> O curso é composto por 4 encontros presenciais. É permitido no máximo 1 falta, sendo
        necessário reposição.
      </Typography>

      {loading && <Skeleton $h="80px" />}

      {hasActiveCohort && (
        <>
          <Typography type="p">
            <strong>Cronograma das aulas — {schedule!.cohort_name}</strong>
          </Typography>
          <ConfirmationList>
            {schedule!.lesson_dates.map((date, i) => (
              <li key={date}>
                {i + 1}ª aula — {formatDate(date)}
              </li>
            ))}
          </ConfirmationList>
        </>
      )}

      {!loading && !!error && <InfoBox variant="warning">{LOAD_RETRY_MESSAGE}</InfoBox>}

      {!loading && !error && !hasActiveCohort && (
        <InfoBox variant="warning">
          Não há nenhuma turma de Integração ativa no momento. Fale com a Equipe de Integração para saber quando a
          próxima começa.
        </InfoBox>
      )}

      <Typography type="p">Venha fazer parte da nossa família!</Typography>

      <Button type="button" variant="primary" size="lg" fullWidth onClick={onContinue} disabled={!hasActiveCohort}>
        Continuar
      </Button>
    </StepStack>
  );
}
