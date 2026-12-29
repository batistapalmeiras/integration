// Libs
import styled from 'styled-components';

export const Motto = styled.h2`
  margin: 0;
  font-size: clamp(22px, 2.6vw, 30px);
  line-height: 1.4;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.ink};

  em {
    font-style: normal;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Purpose = styled.p`
  margin: 0;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  white-space: pre-line;
`;
