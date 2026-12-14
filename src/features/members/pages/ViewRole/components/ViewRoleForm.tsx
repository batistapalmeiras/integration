// Libs
import { RawSelect } from 'bp-kit';
// Components
import { PageHeader } from '../../../../../shared/components/PageHeader';
// Local
import { setViewRole, useViewRole } from '../../../../access';
import { toViewRole, VIEW_ROLES } from '../../../../../shared/domain/access';
import { ROLE_LABELS } from '../../../../../shared/types/enums';
import { Form } from '../styles/ViewRoleForm';

export function ViewRoleForm() {
  const viewRole = useViewRole();

  return (
    <Form>
      <PageHeader title="Módulos" />
      <RawSelect
        label="Ver a Integração como"
        value={viewRole}
        onChange={(event) => setViewRole(toViewRole(event.target.value))}
      >
        {VIEW_ROLES.map((role) => (
          <option key={role} value={role}>
            {ROLE_LABELS[role]}
          </option>
        ))}
      </RawSelect>
    </Form>
  );
}
