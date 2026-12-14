// Libs
import styled from 'styled-components';
// Local
import { TWO_COLUMNS_FROM } from '../../../model/constants';
import { PanelTitle } from '../../../styles';

export const GeneralAdminGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: 'members' 'birthdays-title' 'birthdays' 'agenda-title' 'agenda' 'title' 'funnel';
  gap: ${({ theme }) => theme.spacing.md};

  @container dashboard (min-width: ${TWO_COLUMNS_FROM}) {
    grid-template-columns: minmax(max-content, 1fr) minmax(0, 2fr);
    grid-template-areas:
      'members birthdays-title'
      'members birthdays'
      'agenda-title title'
      'agenda funnel';
  }
`;

export const GridArea = styled.div<{ $area: string }>`
  grid-area: ${({ $area }) => $area};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  min-width: 0;

  & > :first-child {
    flex: 1;
  }
`;

export const AreaTitle = styled(PanelTitle)<{ $area: string }>`
  grid-area: ${({ $area }) => $area};
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

export const FunnelArea = styled.div`
  grid-area: funnel;
  container-type: inline-size;
  min-width: 0;
  display: flex;

  & > * {
    flex: 1;
  }
`;
