// Libs
import styled from 'styled-components';
// Local
import { Panel, PhotoFrame } from '.';

export const Highlight = styled.p`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.4;
  text-align: center;
  color: ${({ theme }) => theme.colors.ink};
`;

export const Pastor = styled(Panel)`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl};

  ${PhotoFrame} {
    flex: 0 1 260px;
    aspect-ratio: 1;
  }
`;
