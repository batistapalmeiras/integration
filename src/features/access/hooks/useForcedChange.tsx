// Libs
import { useAuthCtx, usePasswordForm } from 'bp-kit';
// Local
import { clearMustChangePassword } from '../../../shared/repositories/profiles';

export function useForcedChange(onDone: () => void) {
  const { user } = useAuthCtx();

  return usePasswordForm(async () => {
    if (user) {
      try {
        await clearMustChangePassword(user.id);
      } catch {
        return 'Senha alterada, mas não foi possível concluir. Tente novamente.';
      }
    }

    onDone();
  });
}
