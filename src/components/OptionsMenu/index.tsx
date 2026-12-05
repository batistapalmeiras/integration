// Libs
import { MoreHorizontal } from 'lucide-react';
// Local
import { RoundButton } from './styles';

export { OptionsMenuActions } from './styles';
export { ScheduleMenu } from './ScheduleMenu';

interface IOptionsMenuButtonProps {
  label: string;
  onClick: () => void;
}

export function OptionsMenuButton({ label, onClick }: IOptionsMenuButtonProps) {
  return (
    <RoundButton type="button" aria-label={label} onClick={onClick}>
      <MoreHorizontal size={20} />
    </RoundButton>
  );
}
