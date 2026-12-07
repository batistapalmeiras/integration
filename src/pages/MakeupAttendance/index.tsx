// React
import { useState } from 'react';
// Local
import { PublicPage } from '../../components/PublicPage';
import { getMakeupVideos } from '../../domain/lessonMakeups';
import { saveVisitorIdentity } from '../../lib/visitorIdentity';
import { IdentificationStep } from './components/IdentificationStep';
import { LessonStep } from './components/LessonStep';
import { MakeupDone } from './components/MakeupDone';
import { useMakeupAttendance } from './hooks/useMakeupAttendance';

export function MakeupAttendancePage() {
  const { lessons, identify, confirm, submitting, submitError, lastConfirmed } = useMakeupAttendance();
  const pending = lessons?.lessonNumbers ?? [];
  const [step, setStep] = useState(0);
  const videoCount = getMakeupVideos(pending).length;
  const watching = pending.length > 0 && step < videoCount;

  return (
    <PublicPage title="Reposição de aula" progress={watching ? { current: step + 1, total: videoCount } : undefined}>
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
          step={step}
          onStepChange={setStep}
          submitting={submitting}
          submitError={submitError}
          onConfirm={(notes) => confirm(pending, notes)}
        />
      )}
    </PublicPage>
  );
}
