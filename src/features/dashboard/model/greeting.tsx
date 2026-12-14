// Local
import { SAO_PAULO } from '../../../shared/domain/dates';

export function greeting(): string {
  const hour = Number(new Date().toLocaleString('en-US', { ...SAO_PAULO, hour: 'numeric', hour12: false }));
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export function todayLabel(): string {
  const label = new Date().toLocaleDateString('pt-BR', {
    ...SAO_PAULO,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return label.charAt(0).toUpperCase() + label.slice(1);
}
