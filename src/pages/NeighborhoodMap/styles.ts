// Libs
import styled from 'styled-components';

export const MapLayout = styled.div<{ $withMap: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.md};

  @media ${({ theme }) => theme.media.aboveTablet} {
    grid-template-columns: ${({ $withMap }) => ($withMap ? 'minmax(0, 2fr) minmax(0, 1fr)' : 'minmax(0, 1fr)')};
    height: calc(100vh - 220px);
    min-height: 420px;
  }
`;

export const MapFrame = styled.div`
  position: relative;
  height: 320px;
  border: 1px solid ${({ theme }) => theme.colors.hairline};
  border-radius: ${({ theme }) => theme.rounded.md};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surfaceSoft};

  @media ${({ theme }) => theme.media.aboveTablet} {
    height: 100%;
  }
`;

export const MapCanvas = styled.div`
  position: absolute;
  inset: 0;
`;

export const MapSide = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};

  @media ${({ theme }) => theme.media.aboveTablet} {
    min-height: 0;
  }
`;

export const RankingScroll = styled.div`
  @media ${({ theme }) => theme.media.aboveTablet} {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }
`;

export const FullScreen = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  background: ${({ theme }) => theme.colors.surfaceSoft};
`;

export const FloatingBack = styled.button`
  position: absolute;
  top: calc(${({ theme }) => theme.spacing.md} + env(safe-area-inset-top));
  left: ${({ theme }) => theme.spacing.md};
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: ${({ theme }) => theme.rounded.full};
  background: ${({ theme }) => theme.colors.canvas};
  color: ${({ theme }) => theme.colors.ink};
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
  cursor: pointer;
`;

export const Sheet = styled.section`
  position: absolute;
  left: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  bottom: calc(${({ theme }) => theme.spacing.md} + env(safe-area-inset-bottom));
  max-width: 560px;
  margin-inline: auto;
  border-radius: ${({ theme }) => theme.rounded.lg};
  background: ${({ theme }) => theme.colors.canvas};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
  overflow: hidden;
`;

export const SheetHeader = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  min-height: 72px;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
`;

export const SheetTitle = styled.span`
  flex: 1;
  font-size: ${({ theme }) => theme.typography.titleMd.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`;

export const SheetChevron = styled.span<{ $open: boolean }>`
  display: flex;
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.mutedSoft};
  transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
  transition: transform 0.25s ease;
`;

export const SheetBody = styled.div<{ $open: boolean }>`
  max-height: ${({ $open }) => ($open ? '55vh' : '0')};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  overflow-y: auto;
  transition:
    max-height 0.25s ease,
    visibility 0.25s;
`;

export const SheetAction = styled.div`
  padding: 0 ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.md};

  & > button {
    width: 100%;
  }
`;
