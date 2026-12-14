// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { Button, maskPhone } from 'bp-kit';
import { Save } from 'lucide-react';
// Local
import { useRole } from '../../../../access';
import { Person } from '../../../model/types';
import { UserRole } from '../../../../../shared/types/enums';
import { VisitorForm, VisitorFormActions } from '../../../components/VisitorForm';
import { CreateVisitorFormValues, createVisitorSchema } from '../../../model/schemas';

interface IEditVisitorFormProps {
  person: Person;
  onSave: (values: CreateVisitorFormValues) => Promise<unknown>;
  onBack: () => void;
}

const INTEGRATION_TEAM_STATUSES: Person['status'][] = [
  'initial_contact',
  'retry_contact',
  'welcome_coffee',
  'pending_signup',
];

export function EditVisitorForm({ person, onSave, onBack }: IEditVisitorFormProps) {
  const role = useRole();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = useForm<CreateVisitorFormValues>({
    resolver: zodResolver(createVisitorSchema),
    defaultValues: {
      name: person.name,
      phone: person.phone ? maskPhone(person.phone) : '',
      age: person.age ? String(person.age) : '',
      email: person.email ?? '',
    },
  });

  const canEditFields =
    (role === UserRole.Admin && person.status !== 'member') ||
    role === UserRole.GeneralAdmin ||
    (role === UserRole.IntegrationTeam && INTEGRATION_TEAM_STATUSES.includes(person.status)) ||
    (role === UserRole.Teacher && person.status === 'integration');

  return (
    <VisitorForm control={control} onSubmit={handleSubmit(onSave)} disabled={!canEditFields}>
      <VisitorFormActions>
        {canEditFields && (
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            disabled={!isDirty || person.status === 'archived'}
          >
            <Save size={16} />
            Salvar alterações
          </Button>
        )}
        <Button type="button" variant="secondary" onClick={onBack} disabled={isSubmitting}>
          Voltar
        </Button>
      </VisitorFormActions>
    </VisitorForm>
  );
}
