// Libs
import { Card } from 'bp-kit';
import styled from 'styled-components';

export const PublicStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

export const PublicActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};

  & > button {
    width: 100%;
  }
`;

export const Notice = styled(Card)<{ $tone?: 'success' | 'warning' }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  background: ${({ theme, $tone }) => ($tone === 'warning' ? theme.colors.warningSurface : theme.colors.successSurface)};
  border: 1px solid
    ${({ theme, $tone }) => ($tone === 'warning' ? theme.colors.warningBorder : theme.colors.successBorder)};
  color: ${({ theme }) => theme.colors.ink};
`;
