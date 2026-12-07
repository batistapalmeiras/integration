// React
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
// Libs
import { Button, Checkbox, Textarea, Typography } from 'bp-kit';
import { Check } from 'lucide-react';
// Local
import { getMakeupVideos, lessonsLabel } from '../../../domain/lessonMakeups';
import { ErrorMsg, Form } from '../../../components/PublicPage/styles';
import { ConfirmBlock, VideoWrapper } from '../styles';
import { makeupAttendanceSchema, MakeupAttendanceFormValues } from '../validators/schema';

interface ILessonStepProps {
  lessonNumbers: number[];
  submitting: boolean;
  submitError: string | null;
  onConfirm: (notes: string | undefined) => void;
}

export function LessonStep({ lessonNumbers, submitting, submitError, onConfirm }: ILessonStepProps) {
  const videos = getMakeupVideos(lessonNumbers);
  const [step, setStep] = useState(0);
  const video = videos[step];
  const showForm = !video;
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
      {video && (
        <>
          <Typography type="p">
            Etapa {step + 1} de {videos.length}: assista a <strong>{video.title}</strong> e siga para a próxima.
          </Typography>

          <VideoWrapper>
            <iframe
              key={video.videoId}
              src={`https://www.youtube.com/embed/${video.videoId}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </VideoWrapper>

          <Button type="button" variant="primary" size="lg" fullWidth onClick={() => setStep(step + 1)}>
            Próximo
          </Button>

          {step > 0 && (
            <Button type="button" variant="secondary" size="lg" fullWidth onClick={() => setStep(step - 1)}>
              Voltar
            </Button>
          )}
        </>
      )}

      <ConfirmBlock hidden={!showForm}>
        <Controller
          control={control}
          name="declaration"
          render={({ field }) => (
            <Checkbox
              label={`Declaro que assisti ${lessonsLabel(lessonNumbers, true)} até o final.`}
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
          onClick={() => setStep(videos.length - 1)}
        >
          Voltar
        </Button>
      </ConfirmBlock>
    </Form>
  );
}
