// Libs
import styled from 'styled-components';

export const FormButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};

  & > button {
    width: 100%;
  }
`;
