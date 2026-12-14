// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
// Libs
import { useAuthCtx, useToast } from 'bp-kit';
// Local
import { errorMessage, invalidateQueries, markPipelineStale } from '../../../../../../shared/lib/queryCache';
import { queryKeys } from '../../../../../../shared/lib/queryKeys';
import { AppRoute } from '../../../../../../routes/paths';
import { useCreateVisitor } from '../../../../hooks/useCreateVisitor';
import { useExistingPersonByPhone } from '../../../../hooks/useExistingPersonByPhone';
import { CreateVisitorFormValues, createVisitorSchema } from '../../../../model/schemas';
import { reactivatePerson } from '../../../../services/reactivatePerson';

export function useNewVisitorForm(close: () => void) {
  const navigate = useNavigate();
  const { user } = useAuthCtx();
  const { createPerson } = useCreateVisitor();
  const { show: showToast, toast } = useToast();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CreateVisitorFormValues>({
    resolver: zodResolver(createVisitorSchema),
    defaultValues: { name: '', phone: '', age: '', email: '' },
  });

  const phone = useWatch({ control, name: 'phone' });

  const { existing, dismiss: dismissExisting } = useExistingPersonByPhone(phone);

  const openProfile = (personId: string) => {
    close();
    navigate(`${AppRoute.Visitors}/${personId}`);
  };

  const submit = handleSubmit(async (values) => {
    try {
      await createPerson(values);
      await markPipelineStale();
      await invalidateQueries(queryKeys.visitors);
      close();
    } catch (e) {
      showToast(errorMessage(e) ?? 'Não foi possível salvar.');
    }
  });

  const openExisting = () => {
    if (existing) openProfile(existing.id);
  };

  const reactivateExisting = async () => {
    if (!existing) return;
    await reactivatePerson(existing, user?.id);
    openProfile(existing.id);
  };

  return { control, submit, isSubmitting, toast, existing, dismissExisting, openExisting, reactivateExisting };
}
