// React
import { useState } from 'react';
// Local
import { useAsyncAction } from '../../../shared/lib/useAsyncAction';
import { MakeupLessons } from '../../../shared/domain/publicClasses';
import { confirmMakeupLesson } from '../services/publicMakeup';

export function useConfirm() {
  const [phone, setPhone] = useState('');
  const [lessons, setLessons] = useState<MakeupLessons | null>(null);
  const [lastConfirmed, setLastConfirmed] = useState<number[]>([]);
  const { run, running: submitting, error: submitError } = useAsyncAction();

  const identify = (identifiedPhone: string, found: MakeupLessons) => {
    setPhone(identifiedPhone);
    setLessons(found);
    setLastConfirmed([]);
  };

  const confirm = async (lessonNumbers: number[], notes: string | undefined): Promise<boolean> => {
    const lastLesson = lessonNumbers[lessonNumbers.length - 1];

    const saved = await run(async () => {
      for (const lessonNumber of lessonNumbers) {
        await confirmMakeupLesson(phone, lessonNumber, lessonNumber === lastLesson ? notes?.trim() || null : null);

        setLessons((current) =>
          current && { ...current, lessonNumbers: current.lessonNumbers.filter((number) => number !== lessonNumber) },
        );

        setLastConfirmed((current) => [...current, lessonNumber]);
      }

      return true;
    });

    return !!saved;
  };

  return { lessons, identify, confirm, submitting, submitError, lastConfirmed };
}
