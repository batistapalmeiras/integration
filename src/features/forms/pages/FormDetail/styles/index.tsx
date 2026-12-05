// Libs
import styled from 'styled-components';

export const DetailActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const HeaderTags = styled.span`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const DetailSummary = styled.div`
  @media ${({ theme }) => theme.media.aboveTablet} {
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    gap: ${({ theme }) => theme.spacing.base};

    & > :last-child {
      flex: 0 0 560px;
    }
  }
`;

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.base};

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const DetailBody = styled.div<{ $withSummary: boolean }>`
  @media ${({ theme }) => theme.media.aboveTablet} {
    display: grid;
    grid-template-columns: ${({ $withSummary }) => ($withSummary ? 'minmax(0, 1fr) 360px' : 'minmax(0, 1fr)')};
    align-items: start;
    gap: ${({ theme }) => theme.spacing.lg};

    ${SummaryGrid} {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

export const DetailMain = styled.div`
  min-width: 0;
`;
