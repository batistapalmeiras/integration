// Libs
import styled from 'styled-components';
// Local
import { TWO_COLUMNS_FROM } from '../model/constants';

export const ChurchCard = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.rounded.lg};
  background: ${({ theme }) => theme.gradients.primary};
  color: ${({ theme }) => theme.colors.onPrimary};

`;

export const ChurchCardIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.rounded.md};
  background: rgba(255, 255, 255, 0.2);
`;

export const ChurchCardRow = styled.div`
  display: flex;
  flex: 1;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  width: 100%;
`;

export const ChurchCardText = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ChurchCardLabel = styled.h2`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  font-weight: 600;

  @container dashboard (min-width: ${TWO_COLUMNS_FROM}) {
    font-size: ${({ theme }) => theme.typography.titleMd.fontSize};
  }
`;

export const ChurchCardValue = styled.span`
  font-size: ${({ theme }) => theme.typography.displayXl.fontSize};
  font-weight: 700;
  line-height: 1.1;

  @container dashboard (min-width: ${TWO_COLUMNS_FROM}) {
    font-size: calc(${({ theme }) => theme.typography.displayXl.fontSize} * 1.5);
  }
`;

export const ChurchActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: auto;

  @container dashboard (min-width: ${TWO_COLUMNS_FROM}) {
    flex-wrap: nowrap;
  }
`;
