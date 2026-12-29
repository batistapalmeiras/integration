// Libs
import styled from 'styled-components';
// Local
import { Column, Panel } from '.';

export const Block = styled(Panel)<{ $reversed: boolean }>`
  flex-direction: ${({ $reversed }) => ($reversed ? 'row' : 'row-reverse')};
  flex-wrap: wrap;
  align-items: stretch;
  overflow: hidden;
  gap: 0;
  padding: 0;
`;

export const Copy = styled(Column)`
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xl};
`;

export const Media = styled.div`
  position: relative;
  flex: 1 1 300px;
  min-height: 300px;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
