// Libs
import styled from 'styled-components';

export const PhotoPreview = styled.div`
  display: flex;
  justify-content: center;
  margin: ${({ theme }) => theme.spacing.base} 0;
`;

export const HiddenFileInput = styled.input`
  display: none;
`;

export const PhotoActions = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.lg};

  & > button {
    width: 100%;
    padding-left: ${({ theme }) => theme.spacing.sm};
    padding-right: ${({ theme }) => theme.spacing.sm};
  }
`;
