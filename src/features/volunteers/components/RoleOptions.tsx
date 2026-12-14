// Components
import { groupRolesByModule, ROLE_LABELS, UserRole } from '../../../shared/types/enums';

interface IRoleOptionsProps {
  roles: UserRole[];
}

export function RoleOptions({ roles }: IRoleOptionsProps) {
  return (
    <>
      {groupRolesByModule(roles).map((group) => (
        <optgroup key={group.module} label={group.label}>
          {group.roles.map((role) => (
            <option key={role} value={role}>
              {ROLE_LABELS[role]}
            </option>
          ))}
        </optgroup>
      ))}
    </>
  );
}
