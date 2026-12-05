// Libs
import styled from 'styled-components';

export const StageNote = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
  padding-top: ${({ theme }) => theme.spacing.md};
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};
  color: ${({ theme }) => theme.colors.muted};

  & > svg {
    flex-shrink: 0;
    margin-top: 1px;
  }
`;
