// Local
import { PublicPage } from '../../components/PublicPage';
import { saveVisitorIdentity } from '../../lib/visitorIdentity';
import { IdentificationStep } from './components/IdentificationStep';
import { LessonStep } from './components/LessonStep';
import { MakeupDone } from './components/MakeupDone';
import { useMakeupAttendance } from './hooks/useMakeupAttendance';

export function MakeupAttendancePage() {
  const { lessons, identify, confirm, submitting, submitError, lastConfirmed } = useMakeupAttendance();
  const pending = lessons?.lessonNumbers ?? [];

  return (
    <PublicPage title="Reposição de aula">
      {!lessons && (
        <IdentificationStep
          onFound={(phone, found) => {
            saveVisitorIdentity({ phone, name: found.personName });
            identify(phone, found);
          }}
        />
      )}

      {lessons && pending.length === 0 && <MakeupDone lessons={lessons} lastConfirmed={lastConfirmed} />}

      {lessons && pending.length > 0 && (
        <LessonStep
          lessonNumbers={pending}
          submitting={submitting}
          submitError={submitError}
          onConfirm={(notes) => confirm(pending, notes)}
        />
      )}
    </PublicPage>
  );
}
