// Libs
import { GraduationCap, Send } from 'lucide-react';
import { Checkbox, LinkButton, ModalTitle, Skeleton, useModal } from 'bp-kit';
// Local
import { formatDate, todayKey } from '../../../../domain/dates';
import { hasCompletedLessons } from '../../../../domain/membership';
import { makeupLessonMessage, membershipInterestMessage } from '../../../../domain/whatsapp';
import { Person } from '../../../../features/visitors';
import { LessonList, LessonRow } from '../styles';
import { StageCard } from './StageCard';
import { WhatsAppMessageBox } from './WhatsAppMessageBox';

interface IntegrationClassState {
  lessons: { id: string; number: number; date: string }[];
  attendanceByLesson: Record<string, { id: string; attended: boolean }>;
  attendedCount: number;
}

interface Props {
  person: Person;
  integrationClass: IntegrationClassState | null;
  loading: boolean;
  canRecordAttendance: boolean;
  onToggle: (lessonId: string, attended: boolean) => Promise<void>;
  onMembershipInterestSent: () => Promise<void>;
}

export function IntegrationStagePanel({
  person,
  integrationClass,
  loading,
  canRecordAttendance,
  onToggle,
  onMembershipInterestSent,
}: Props) {
  const { open, close, modal } = useModal('drawer');

  if (loading || !integrationClass) return <Skeleton $h="120px" />;

  const { lessons, attendanceByLesson, attendedCount } = integrationClass;
  const lastLesson = lessons[lessons.length - 1];
  const makeupUnlocked = !!lastLesson && lastLesson.date < todayKey();
  const eligible = hasCompletedLessons(attendedCount, lessons.length);
  const missedNumbers = lessons.filter((lesson) => !attendanceByLesson[lesson.id]?.attended).map((lesson) => lesson.number);
  const needsMakeup = canRecordAttendance && makeupUnlocked && missedNumbers.length > 0;

  const openMakeupMessage = () => {
    open(
      <>
        <ModalTitle onClose={close}>Reposição de aula</ModalTitle>
        <WhatsAppMessageBox
          person={person}
          defaultMessage={makeupLessonMessage(person.name, missedNumbers)}
          buttonLabel="Enviar pelo WhatsApp"
          rows={16}
          bare
          onOpen={close}
        />
      </>,
    );
  };

  return (
    <StageCard
      title="Presença nas aulas"
      summary={{
        icon: GraduationCap,
        title: `${attendedCount} de ${lessons.length} aulas`,
        text: eligible ? 'Já pode receber a Ficha de Interesse.' : 'Marque a presença em cada aula.',
      }}
    >
      <LessonList>
        {lessons.map((lesson) => {
          const attended = attendanceByLesson[lesson.id]?.attended ?? false;
          return (
            <LessonRow key={lesson.id}>
              <Checkbox
                label={`Aula ${lesson.number} (${formatDate(lesson.date)})`}
                checked={attended}
                disabled={!canRecordAttendance}
                onChange={(e) => onToggle(lesson.id, e.target.checked)}
              />
            </LessonRow>
          );
        })}
      </LessonList>

      {needsMakeup && (
        <LinkButton type="button" onClick={openMakeupMessage}>
          <Send size={14} />
          Enviar link de reposição
        </LinkButton>
      )}

      {canRecordAttendance && (
        <WhatsAppMessageBox
          person={person}
          defaultMessage={membershipInterestMessage(person.name, eligible)}
          buttonLabel="Enviar Ficha de Interesse"
          bare
          onOpen={onMembershipInterestSent}
        />
      )}

      {modal}
    </StageCard>
  );
}
