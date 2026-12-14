// Libs
import { GraduationCap, KeyRound, User } from 'lucide-react';
// Components
import { SectionItem } from '../../../shared/components/SectionShell';
// Local
import { PERSON_SECTIONS } from './constants';

interface IPersonItemsOptions {
  integration?: boolean;
}

export function personItems(base: string, { integration = false }: IPersonItemsOptions = {}): SectionItem[] {
  return [
    { label: 'Cadastro', path: base, icon: User },
    ...(integration ? [{ label: 'Integração', path: `${base}/${PERSON_SECTIONS.integration}`, icon: GraduationCap }] : []),
    { label: 'Acesso', path: `${base}/${PERSON_SECTIONS.access}`, icon: KeyRound },
  ];
}
