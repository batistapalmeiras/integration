// Libs
import styled from 'styled-components';

export const Header = styled.header`
  padding: ${({ theme }) => theme.spacing.md} 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.hairline};
`;

export const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  max-width: 1120px;
  margin: 0 auto;

  img {
    width: auto;
    height: 40px;
  }
`;

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;

  a {
    padding: ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.body};
  }
`;
