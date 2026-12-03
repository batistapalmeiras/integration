// React
import { useState } from 'react';
// Local
import { PublicPage } from '../../components/PublicPage';
import { saveVisitorIdentity } from '../../lib/visitorIdentity';
import { IdentificationStep } from './components/IdentificationStep';
import { LessonList } from './components/LessonList';
import { LessonStep } from './components/LessonStep';
import { useMakeupAttendance } from './hooks/useMakeupAttendance';

export function MakeupAttendancePage() {
  const { lessons, identify, confirm, submitting, submitError, lastConfirmed } = useMakeupAttendance();
  const [selected, setSelected] = useState<number | null>(null);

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

      {lessons && selected === null && <LessonList lessons={lessons} lastConfirmed={lastConfirmed} onSelect={setSelected} />}

      {lessons && selected !== null && (
        <LessonStep
          key={selected}
          lessonNumber={selected}
          submitting={submitting}
          submitError={submitError}
          onConfirm={async (notes) => {
            if (await confirm(selected, notes)) setSelected(null);
          }}
          onBack={() => setSelected(null)}
        />
      )}
    </PublicPage>
  );
}
