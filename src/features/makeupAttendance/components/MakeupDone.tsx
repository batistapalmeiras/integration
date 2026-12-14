// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, firstNameOf, InfoBox, Typography } from 'bp-kit';
// Local
import { lessonsLabel } from '../../../shared/domain/lessonMakeups';
import { Form } from '../../../shared/components/PublicPage/styles';
import { AppRoute } from '../../../routes/paths';
import { MakeupLessons } from '../../../shared/domain/publicClasses';

interface IMakeupDoneProps {
  lessons: MakeupLessons;
  lastConfirmed: number[];
}

export function MakeupDone({ lessons, lastConfirmed }: IMakeupDoneProps) {
  const navigate = useNavigate();
  const { personName, cohortName } = lessons;

  return (
    <Form as="div">
      {lastConfirmed.length > 0 && (
        <InfoBox variant="info">
          Presença confirmada {lastConfirmed.length > 1 ? 'nas' : 'na'} {lessonsLabel(lastConfirmed)} — {cohortName}. Obrigado por assistir!
        </InfoBox>
      )}

      <Typography type="p">
        {firstNameOf(personName)}, você não tem nenhuma aula para repor. Se tem interesse em se tornar membro da nossa
        igreja, já pode preencher a Ficha de Interesse do Conselho.
      </Typography>
      <Button type="button" variant="primary" size="lg" fullWidth onClick={() => navigate(AppRoute.MembershipInterest)}>
        Preencher Ficha de Interesse
      </Button>
    </Form>
  );
}
