// Libs
import { useToast } from 'bp-kit';
// Local
import { publicFormPath } from '../../../routes/paths';
import { FormDefinition } from '../model/types';

export function useCopyLink() {
  const { show, toast } = useToast();

  const copyLink = async (form: FormDefinition) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${publicFormPath(form.slug)}`);
      show('Link copiado');
    } catch {
      show('Não foi possível copiar o link');
    }
  };

  return { copyLink, toast };
}
