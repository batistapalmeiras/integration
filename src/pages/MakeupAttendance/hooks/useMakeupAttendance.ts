// React
import { useState } from 'react';
// Local
import { useAsyncAction } from '../../../lib/useAsyncAction';
import { confirmMakeupLesson, MakeupLessons } from '../../../repositories/publicForms';

export function useMakeupAttendance() {
  const [phone, setPhone] = useState('');
  const [lessons, setLessons] = useState<MakeupLessons | null>(null);
  const [lastConfirmed, setLastConfirmed] = useState<number | null>(null);
  const { run, running: submitting, error: submitError } = useAsyncAction();

  const identify = (identifiedPhone: string, found: MakeupLessons) => {
    setPhone(identifiedPhone);
    setLessons(found);
    setLastConfirmed(null);
  };

  const confirm = async (lessonNumber: number, notes: string | undefined): Promise<boolean> => {
    const saved = await run(async () => {
      await confirmMakeupLesson(phone, lessonNumber, notes?.trim() || null);
      return true;
    });
    if (!saved) return false;
    setLessons((current) =>
      current && { ...current, lessonNumbers: current.lessonNumbers.filter((number) => number !== lessonNumber) },
    );
    setLastConfirmed(lessonNumber);
    return true;
  };

  return { lessons, identify, confirm, submitting, submitError, lastConfirmed };
}
