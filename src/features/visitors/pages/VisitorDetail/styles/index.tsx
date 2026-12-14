// Libs
import styled from 'styled-components';
// Components
import { WideContent } from '../../../../../shared/components/PageColumns';

export const Content = styled(WideContent)`
  gap: ${({ theme }) => theme.spacing.base};
`;

export const Hero = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: 'action' 'side' 'notes' 'history';
  gap: ${({ theme }) => theme.spacing.base};

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr) 300px;
    grid-template-areas: 'action side' 'notes side' 'history side';
    align-items: start;
  }
`;

export const ActionArea = styled.div`
  grid-area: action;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.base};
  min-width: 0;
`;

export const SideArea = styled.div`
  grid-area: side;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.base};
  min-width: 0;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: sticky;
    top: ${({ theme }) => theme.spacing.base};
  }
`;

export const NotesArea = styled.div`
  grid-area: notes;
  min-width: 0;
`;

export const HistoryArea = styled.div`
  grid-area: history;
  min-width: 0;
`;

export const StatusLine = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

export const MenuSlot = styled.span`
  margin-left: auto;
`;

export const StepBody = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;
