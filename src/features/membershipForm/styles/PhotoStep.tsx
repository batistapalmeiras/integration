// Libs
import styled from 'styled-components';
// Local
import { ErrorMsg } from '../../../shared/components/PublicPage/styles';

export const PhotoActions = styled.div`
  display: flex;
  justify-content: center;
`;

export const PhotoInput = styled.input`
  display: none;
`;

export const PhotoError = styled(ErrorMsg)`
  text-align: center;
`;
