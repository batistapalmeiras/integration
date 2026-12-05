// React
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
// Libs
import { Button, Checkbox, Textarea, Typography } from 'bp-kit';
import { Check } from 'lucide-react';
// Local
import { getMakeupVideoId } from '../../../domain/lessonMakeups';
import { ErrorMsg, Form } from '../../../components/PublicPage/styles';
import { ConfirmBlock, VideoWrapper } from '../styles';
import { makeupAttendanceSchema, MakeupAttendanceFormValues } from '../validators/schema';

interface ILessonStepProps {
  lessonNumber: number;
  submitting: boolean;
  submitError: string | null;
  onConfirm: (notes: string | undefined) => void;
  onBack: () => void;
}

export function LessonStep({ lessonNumber, submitting, submitError, onConfirm, onBack }: ILessonStepProps) {
  const [showForm, setShowForm] = useState(false);
  const videoId = getMakeupVideoId(lessonNumber);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<MakeupAttendanceFormValues>({
    resolver: zodResolver(makeupAttendanceSchema),
    defaultValues: { notes: '' },
  });

  const onSubmit = handleSubmit((values) => onConfirm(values.notes));

  return (
    <Form onSubmit={onSubmit}>
      <Typography type="p">
        Assista abaixo à <strong>Aula {lessonNumber}</strong> e confirme ao final.
      </Typography>

      {!showForm && (
        <>
          {videoId && (
            <VideoWrapper>
              <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                title={`Aula ${lessonNumber}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </VideoWrapper>
          )}

          <Button type="button" variant="primary" size="lg" fullWidth onClick={() => setShowForm(true)}>
            Próximo
          </Button>

          <Button type="button" variant="secondary" size="lg" fullWidth onClick={onBack}>
            Voltar
          </Button>
        </>
      )}

      <ConfirmBlock hidden={!showForm}>
        <Controller
          control={control}
          name="declaration"
          render={({ field }) => (
            <Checkbox
              label={`Declaro que assisti a Aula ${lessonNumber} até o final.`}
              checked={field.value ?? false}
              onChange={(e) => field.onChange(e.target.checked)}
            />
          )}
        />
        {errors.declaration && <ErrorMsg>{errors.declaration.message}</ErrorMsg>}

        <Textarea
          label="Teve alguma dúvida ou algo te chamou a atenção? (opcional)"
          control={control}
          name="notes"
          rows={4}
        />

        {submitError && <ErrorMsg>{submitError}</ErrorMsg>}

        <Button type="submit" variant="primary" size="lg" fullWidth loading={submitting} loadingText="Enviando...">
          <Check size={16} />
          Confirmar presença
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="lg"
          fullWidth
          disabled={submitting}
          onClick={() => setShowForm(false)}
        >
          Voltar
        </Button>
      </ConfirmBlock>
    </Form>
  );
}
