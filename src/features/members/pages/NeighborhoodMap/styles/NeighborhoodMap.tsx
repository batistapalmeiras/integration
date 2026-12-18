// Libs
import styled from 'styled-components';

export const MapCanvas = styled.div`
  position: absolute;
  inset: 0;
`;

export const CenterButton = styled.button`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: ${({ theme }) => theme.rounded.md};
  background: ${({ theme }) => theme.colors.canvas};
  color: ${({ theme }) => theme.colors.ink};
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  cursor: pointer;
`;
