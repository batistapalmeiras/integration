// Libs
import { Card } from 'bp-kit';
import styled from 'styled-components';

export const Section = styled.section<{ $soft?: boolean }>`
  padding: ${({ theme }) => theme.spacing.xxl} 20px;
  background: ${({ theme, $soft }) => ($soft ? theme.colors.surfaceSoft : theme.colors.canvas)};
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
`;

export const Columns = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 40px;
`;

export const Column = styled.div`
  display: flex;
  flex: 1 1 300px;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.base};
  min-width: 0;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: ${({ theme }) => theme.spacing.base};
`;

export const Panel = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const Title = styled.h2`
  margin: 0;
  font-size: clamp(28px, 3vw, 32px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.5px;
  color: ${({ theme }) => theme.colors.ink};
`;

export const Subtitle = styled.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.titleMd.fontSize};
  font-weight: ${({ theme }) => theme.typography.titleMd.fontWeight};
  color: ${({ theme }) => theme.colors.ink};
`;

export const Paragraph = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.body};
`;

export const Muted = styled.span`
  font-size: ${({ theme }) => theme.typography.captionSm.fontSize};
  color: ${({ theme }) => theme.colors.muted};
`;

export const TextLink = styled.a`
  overflow-wrap: anywhere;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.luxe};
`;

export const Photo = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: ${({ theme }) => theme.rounded.md};
  object-fit: cover;
`;

export const PhotoFrame = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: ${({ theme }) => theme.rounded.md};
  background: ${({ theme }) => theme.colors.primarySoft};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  color: ${({ theme }) => theme.colors.luxe};
`;
