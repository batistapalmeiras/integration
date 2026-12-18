// Libs
import styled from 'styled-components';
// Components
import { Badge } from '../../../shared/components/CountBadge/styles';

export const CountPill = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 22px;
  padding: 0 ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.rounded.full};
  background: ${({ theme }) => theme.colors.surfaceSoft};
  color: ${({ theme }) => theme.colors.muted};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
  font-weight: 600;
`;

export const DayText = styled.span`
  color: ${({ theme }) => theme.colors.muted};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
`;

export const DaySuffix = styled.span`
  display: none;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: inline;
  }
`;

export const HeaderCounts = styled.div`
  ${Badge} {
    margin: ${({ theme }) => theme.spacing.xs} 0 0;
  }
`;
