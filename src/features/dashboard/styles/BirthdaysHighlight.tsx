// Libs
import styled from 'styled-components';

export const AreaHeading = styled.div<{ $area: string }>`
  grid-area: ${({ $area }) => $area};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.sm};
`;
