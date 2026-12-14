// React
import { ReactNode } from 'react';
// Libs
import { Typography } from 'bp-kit';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// Local
import { ActionRow, Arrow, Label, Row, Wrapper } from './styles';

export { ActionRow as SwitcherActionRow };

interface IArrowSwitcherProps {
  title: string;
  caption?: string;
  previousLabel: string;
  nextLabel: string;
  onPrevious?: () => void;
  onNext?: () => void;
  action?: ReactNode;
}

export function ArrowSwitcher({ title, caption, previousLabel, nextLabel, onPrevious, onNext, action }: IArrowSwitcherProps) {
  return (
    <Row>
      <Wrapper>
        <Arrow type="button" aria-label={previousLabel} disabled={!onPrevious} onClick={onPrevious}>
          <ChevronLeft size={20} />
        </Arrow>
        <Label>
          <Typography type="h4">{title}</Typography>
          {caption && <Typography type="caption">{caption}</Typography>}
        </Label>
        <Arrow type="button" aria-label={nextLabel} disabled={!onNext} onClick={onNext}>
          <ChevronRight size={20} />
        </Arrow>
      </Wrapper>
      {action}
    </Row>
  );
}
