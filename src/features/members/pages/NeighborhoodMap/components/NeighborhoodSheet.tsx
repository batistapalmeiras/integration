// React
import { useState } from 'react';
// Libs
import { Button } from 'bp-kit';
import { ChevronUp } from 'lucide-react';
// Components
import { NeighborhoodRanking, NeighborhoodRow } from '../../../../../shared/components/NeighborhoodRanking';
// Local
import { NeighborhoodStat } from '../../../../../shared/domain/neighborhoods';
import { Sheet, SheetAction, SheetBody, SheetChevron, SheetHeader, SheetTitle } from '../styles/NeighborhoodSheet';

interface INeighborhoodSheetProps {
  stats: NeighborhoodStat[];
  selected: NeighborhoodStat | undefined;
  onSelect: (key: string) => void;
  onShowMembers: () => void;
}

export function NeighborhoodSheet({ stats, selected, onSelect, onShowMembers }: INeighborhoodSheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet>
      <SheetHeader type="button" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
        {selected ? <NeighborhoodRow stat={selected} /> : <SheetTitle>{`${stats.length} bairros`}</SheetTitle>}
        <SheetChevron $open={open} aria-hidden="true">
          <ChevronUp size={20} />
        </SheetChevron>
      </SheetHeader>
      <SheetBody $open={open}>
        <NeighborhoodRanking
          stats={stats}
          selectedKey={selected?.key}
          onSelect={(key) => {
            onSelect(key);
            setOpen(false);
          }}
        />
      </SheetBody>
      {selected && !open && (
        <SheetAction>
          <Button variant="primary" onClick={onShowMembers}>
            {`Ver membros de ${selected.neighborhood}`}
          </Button>
        </SheetAction>
      )}
    </Sheet>
  );
}
