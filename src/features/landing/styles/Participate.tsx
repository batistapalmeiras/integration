// Libs
import styled from 'styled-components';
// Local
import { Column, Panel } from '.';

export const Blocks = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xl};

  @media ${({ theme }) => theme.media.aboveMobile} {
    grid-auto-rows: 1fr;
  }
`;

export const Block = styled(Panel)<{ $reversed: boolean }>`
  flex-direction: column-reverse;
  overflow: hidden;
  gap: 0;
  padding: 0;

  @media ${({ theme }) => theme.media.aboveMobile} {
    flex-direction: ${({ $reversed }) => ($reversed ? 'row' : 'row-reverse')};
  }
`;

export const Copy = styled(Column)`
  flex: 1 1 auto;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.base} 0 0;

  @media ${({ theme }) => theme.media.aboveMobile} {
    flex: 1 1 0;
    padding: ${({ theme }) => theme.spacing.xl};
  }
`;

export const Media = styled.div`
  position: relative;
  flex: none;
  height: 260px;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border-radius: ${({ theme }) => theme.rounded.md};
    object-fit: cover;
  }

  @media ${({ theme }) => theme.media.aboveMobile} {
    flex: 1 1 0;
    height: auto;
    min-height: 440px;

    img {
      border-radius: 0;
    }
  }
`;
