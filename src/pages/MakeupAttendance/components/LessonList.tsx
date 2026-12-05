// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, firstNameOf, InfoBox, Typography } from 'bp-kit';
// Local
import { Form } from '../../../components/PublicPage/styles';
import { AppRoute } from '../../../routes/paths';
import { MakeupLessons } from '../../../repositories/publicForms';

interface ILessonListProps {
  lessons: MakeupLessons;
  lastConfirmed: number | null;
  onSelect: (lessonNumber: number) => void;
}

export function LessonList({ lessons, lastConfirmed, onSelect }: ILessonListProps) {
  const navigate = useNavigate();
  const { personName, cohortName, lessonNumbers } = lessons;
  const done = lessonNumbers.length === 0;

  return (
    <Form as="div">
      {lastConfirmed !== null && (
        <InfoBox variant="info">
          Presença confirmada na Aula {lastConfirmed} — {cohortName}. Obrigado por assistir!
        </InfoBox>
      )}

      {done ? (
        <>
          <Typography type="p">
            {firstNameOf(personName)}, você não tem nenhuma aula para repor. Se tem interesse em se tornar membro da nossa
            igreja, já pode preencher a Ficha de Interesse do Conselho.
          </Typography>
          <Button type="button" variant="primary" size="lg" fullWidth onClick={() => navigate(AppRoute.MembershipInterest)}>
            Preencher Ficha de Interesse
          </Button>
        </>
      ) : (
        <>
          <Typography type="p">
            Olá, {firstNameOf(personName)}! {lessonNumbers.length === 1 ? 'Esta é a aula que falta' : 'Estas são as aulas que faltam'}{' '}
            da {cohortName}. Escolha a aula que você quer repor:
          </Typography>
          {lessonNumbers.map((number) => (
            <Button key={number} type="button" variant="secondary" size="lg" fullWidth onClick={() => onSelect(number)}>
              Aula {number}
            </Button>
          ))}
        </>
      )}
    </Form>
  );
}
