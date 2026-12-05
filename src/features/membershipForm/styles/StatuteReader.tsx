// Libs
import styled from 'styled-components';

export const Reader = styled.article`
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  font-family: ${({ theme }) => theme.typography.fontFamily};
  color: ${({ theme }) => theme.colors.body};
`;

export const ReaderHeader = styled.header`
  position: sticky;
  top: -20px;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: -20px;
  padding: 20px 0 ${({ theme }) => theme.spacing.base};
  background: ${({ theme }) => theme.colors.canvas};
  border-bottom: 1px solid ${({ theme }) => theme.colors.hairline};
`;

export const ReaderHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  flex: 1;
`;

export const ReaderTitle = styled.h2`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.titleMd.fontSize};
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.ink};
`;

export const Article = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const ArticleLabel = styled.h3`
  margin: 0;
  align-self: flex-start;
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.rounded.xs};
  background: ${({ theme }) => theme.colors.primarySoft};
  font-size: ${({ theme }) => theme.typography.caption.fontSize};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.luxe};
`;

export const Paragraph = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.bodyMd.fontSize};
  line-height: 1.65;
`;

export const ParagraphLabel = styled.strong`
  color: ${({ theme }) => theme.colors.ink};
  margin-right: ${({ theme }) => theme.spacing.xs};
`;

export const Clauses = styled.ol`
  list-style: none;
  margin: ${({ theme }) => theme.spacing.md} 0 0;
  padding: 0 0 0 ${({ theme }) => theme.spacing.sm};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  border-left: 2px solid ${({ theme }) => theme.colors.hairline};
`;

export const Clause = styled.li`
  display: grid;
  grid-template-columns: 2.25rem 1fr;
  gap: ${({ theme }) => theme.spacing.xs};
  font-size: ${({ theme }) => theme.typography.bodyMd.fontSize};
  line-height: 1.6;
`;

export const ClauseLabel = styled.span`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.ink};
  text-align: right;
  padding-right: ${({ theme }) => theme.spacing.xs};
`;

export const ReaderFooter = styled.div`
  padding-top: ${({ theme }) => theme.spacing.sm};
`;
