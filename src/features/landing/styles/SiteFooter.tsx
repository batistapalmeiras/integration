// Libs
import styled from 'styled-components';

export const Footer = styled.footer`
  padding: ${({ theme }) => theme.spacing.xxl} 20px ${({ theme }) => theme.spacing.xl};
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};
  background: ${({ theme }) => theme.colors.surfaceSoft};
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};

  @media ${({ theme }) => theme.media.mobile} {
    grid-template-columns: 1fr;
    gap: 0;
  }
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  color: ${({ theme }) => theme.colors.body};

  a {
    overflow-wrap: anywhere;
    color: inherit;
  }

  a:hover {
    text-decoration: underline;
  }

  address {
    font-style: normal;
    line-height: 1.6;
    white-space: pre-line;
  }

  @media ${({ theme }) => theme.media.mobile} {
    padding: ${({ theme }) => theme.spacing.lg} 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.hairline};

    &:first-child {
      padding-top: 0;
    }
  }
`;

export const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.base};
  padding-top: ${({ theme }) => theme.spacing.lg};
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};

  @media ${({ theme }) => theme.media.mobile} {
    padding-top: 0;
    border-top: 0;
  }
`;

export const Brand = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.base};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};

  img {
    width: auto;
    height: 32px;
  }
`;
