// Libs
import styled from 'styled-components';
// Components
import { Fields } from '../../../shared/components/Panel';

export const RelativeGrid = styled(Fields)`
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
`;

export const ChildLinks = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;
