// Libs
import styled from 'styled-components';

export const Header = styled.header<{ $scrolled: boolean }>`
  position: sticky;
  top: 0;
  z-index: 10;
  padding: ${({ theme }) => theme.spacing.md} 20px;
  border-bottom: 1px solid ${({ theme, $scrolled }) => ($scrolled ? theme.colors.hairline : 'transparent')};
  background: ${({ theme }) => theme.colors.canvas};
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

export const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;

  @media ${({ theme }) => theme.media.mobile} {
    display: flex;
  }
`;

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;

  @media ${({ theme }) => theme.media.mobile} {
    display: none;
  }

  a {
    padding: ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.body};
  }

  a.active {
    color: ${({ theme }) => theme.colors.luxe};
  }
`;
