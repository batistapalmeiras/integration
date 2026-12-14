// Libs
import styled from 'styled-components';
// Components
import { List } from '../../../shared/components/List';

export const GroupCard = styled.section`
  margin-top: ${({ theme }) => theme.spacing.base};
  border: 1px solid ${({ theme }) => theme.colors.hairline};
  border-radius: ${({ theme }) => theme.rounded.md};
  background: ${({ theme }) => theme.colors.canvas};
  overflow: hidden;
`;

export const GroupHeader = styled.header`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
`;

export const GroupTitle = styled.h3`
  flex: 1;
  min-width: 0;
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-size: ${({ theme }) => theme.typography.bodySm.fontSize};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`;

export const GroupList = styled(List)`
  border: 0;
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};
  border-radius: 0;
`;
