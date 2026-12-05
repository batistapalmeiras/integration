// Libs
import styled from 'styled-components';

export const AnswerList = styled.dl`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  margin: 0;

  & dt {
    font-family: ${({ theme }) => theme.typography.fontFamily};
    font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
    color: ${({ theme }) => theme.colors.muted};
  }

  & dd {
    margin: 2px 0 0;
    font-family: ${({ theme }) => theme.typography.fontFamily};
    font-size: ${({ theme }) => theme.typography.bodyMd.fontSize};
    color: ${({ theme }) => theme.colors.ink};
  }
`;
