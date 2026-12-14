// React
import { useState } from 'react';
import { useForm } from 'react-hook-form';
// Libs
import { Button, Form, ModalActions, ModalTitle, useToast } from 'bp-kit';
import { Save } from 'lucide-react';
// Local
import { errorMessage } from '../../../../../shared/lib/queryCache';
import { FamilyFields, FamilyFormValues, familyFormValues, saveFamily } from '../../../../family';
import { Relative } from '../../../../../shared/domain/family';

interface IFamilyModalProps {
  personId: string;
  family: Relative[];
  close: () => void;
}

export function FamilyModal({ personId, family, close }: IFamilyModalProps) {
  const { show: showToast, toast } = useToast();
  const [picking, setPicking] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = useForm<FamilyFormValues>({ defaultValues: familyFormValues(family) });

  const submit = handleSubmit(async (values) => {
    try {
      await saveFamily(personId, values);
      close();
    } catch (e) {
      showToast(errorMessage(e) ?? 'Não foi possível salvar.');
    }
  });

  return (
    <>
      <ModalTitle onClose={close}>Família</ModalTitle>
      <Form onSubmit={submit}>
        <FamilyFields
          personId={personId}
          family={family}
          control={control}
          startOpen
          onPickingChange={setPicking}
        />
        {!picking && (
          <ModalActions>
            <Button type="submit" variant="primary" loading={isSubmitting} disabled={!isDirty}>
              <Save size={16} />
              Salvar
            </Button>
          </ModalActions>
        )}
      </Form>
      {toast}
    </>
  );
}
