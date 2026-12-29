// Libs
import { fadeIn } from 'bp-kit';
import styled, { keyframes } from 'styled-components';

const slideFromRight = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: flex-end;
  background: rgba(0, 0, 0, 0.35);
  animation: ${fadeIn} 0.2s ease;
`;

export const Panel = styled.div`
  display: flex;
  flex-direction: column;
  width: min(80vw, 320px);
  height: 100%;
  padding: ${({ theme }) => theme.spacing.md} 20px;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.canvas};
  box-shadow: ${({ theme }) => theme.shadows.md};
  animation: ${slideFromRight} 0.25s cubic-bezier(0.32, 0.72, 0, 1);

  a {
    padding: ${({ theme }) => theme.spacing.base} 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.hairline};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }

  a.active {
    color: ${({ theme }) => theme.colors.luxe};
  }
`;

export const CloseButton = styled.button`
  display: flex;
  align-self: flex-end;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;
`;
