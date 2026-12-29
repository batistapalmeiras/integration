// Libs
import styled, { css } from 'styled-components';
// Local
import { Muted, Subtitle } from '.';

export const VideoLink = styled.a`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.ink};
`;

export const Cover = styled.span`
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border-radius: ${({ theme }) => theme.rounded.md};
  background: ${({ theme }) => theme.colors.hairline};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const Duration = styled.span`
  position: absolute;
  right: ${({ theme }) => theme.spacing.md};
  bottom: ${({ theme }) => theme.spacing.md};
  padding: 2px 6px;
  border-radius: ${({ theme }) => theme.rounded.sm};
  background: rgba(0, 0, 0, 0.75);
  font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
  color: #fff;
`;

const twoLines = css`
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`;

export const VideoTitle = styled(Subtitle)`
  ${twoLines}
`;

export const VideoDescription = styled(Muted)`
  ${twoLines}
`;

export const SeriesLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.base};
  border: 1px solid ${({ theme }) => theme.colors.hairline};
  border-radius: ${({ theme }) => theme.rounded.md};
  background: ${({ theme }) => theme.colors.canvas};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`;

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};

  a {
    display: inline-flex;
    align-items: center;
    height: 44px;
    padding: 0 ${({ theme }) => theme.spacing.lg};
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    border-radius: ${({ theme }) => theme.rounded.sm};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.ink};
  }
`;
