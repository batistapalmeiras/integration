// React
import { useNavigate } from 'react-router-dom';
// Libs
import { BottomSheet, Button } from 'bp-kit';
import { History, Pencil, Plus } from 'lucide-react';
// Local
import { OptionsMenuActions } from './styles';

interface IScheduleMenuProps {
  title: string;
  createLabel: string;
  createBlockedHint: string;
  canCreate: boolean;
  historyPath: string;
  onCreate: () => void;
  onEdit?: () => void;
  onClose: () => void;
}

export function ScheduleMenu({
  title,
  createLabel,
  createBlockedHint,
  canCreate,
  historyPath,
  onCreate,
  onEdit,
  onClose,
}: IScheduleMenuProps) {
  const navigate = useNavigate();
  const closeThen = (action: () => void) => () => {
    onClose();
    action();
  };

  return (
    <BottomSheet title={title} height="half" onClose={onClose}>
      <OptionsMenuActions>
        <Button
          type="button"
          variant="secondary"
          disabled={!canCreate}
          title={canCreate ? undefined : createBlockedHint}
          onClick={closeThen(onCreate)}
        >
          <Plus size={16} />
          {createLabel}
        </Button>
        {onEdit && (
          <Button type="button" variant="secondary" onClick={closeThen(onEdit)}>
            <Pencil size={16} />
            Editar
          </Button>
        )}
        <Button type="button" variant="secondary" onClick={() => navigate(historyPath)}>
          <History size={16} />
          Histórico
        </Button>
      </OptionsMenuActions>
    </BottomSheet>
  );
}
