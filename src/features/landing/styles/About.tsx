// Libs
import styled from 'styled-components';
// Local
import { Panel, Photo } from '.';

export const Highlight = styled.p`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.4;
  text-align: center;
  color: ${({ theme }) => theme.colors.ink};
`;

export const Pastor = styled(Panel)`
  flex-direction: column;
  overflow: hidden;
  gap: 0;
  padding: 0;

  > ${Photo} {
    aspect-ratio: 1;
    border-radius: ${({ theme }) => theme.rounded.md};
  }

  > div {
    flex: 1 1 auto;
    justify-content: center;
    padding: ${({ theme }) => theme.spacing.base} 0 0;
  }

  @media ${({ theme }) => theme.media.aboveMobile} {
    flex-direction: row;

    > ${Photo} {
      flex: none;
      width: 320px;
      min-height: 320px;
      aspect-ratio: auto;
      border-radius: 0;
    }

    > div {
      flex: 1 1 0;
      padding: ${({ theme }) => theme.spacing.xl};
    }
  }
`;
