// Libs
import styled from 'styled-components';

export const ReportSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};

  & + & {
    margin-top: ${({ theme }) => theme.spacing.xl};
  }
`;
