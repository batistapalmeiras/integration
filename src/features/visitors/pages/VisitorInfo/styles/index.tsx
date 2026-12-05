// Libs
import styled from 'styled-components';
import { TabBar } from 'bp-kit';

export const SectionStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

export const InfoTabBar = styled(TabBar)`
  margin-bottom: 0;
`;

export const FlagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;
