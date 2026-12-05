// Libs
import styled from 'styled-components';

export const CompactRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: 0 ${({ theme }) => theme.spacing.xs};

  & > :first-child {
    flex: 1;
    min-width: 0;
  }

  & > :last-child {
    flex-shrink: 0;
    width: auto;
  }
`;
