// Libs
import styled from 'styled-components';

export const RelativeList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  margin: ${({ theme }) => theme.spacing.base} 0;
`;
