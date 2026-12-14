// React
import { Link } from 'react-router-dom';
// Libs
import styled from 'styled-components';

export const StageLink = styled(Link)`
  display: flex;
  color: inherit;
  text-decoration: none;

  & > div {
    flex: 1;
    display: flex;
    align-items: center;
    transition: border-color 0.15s;
  }

  &:hover > div {
    border-color: ${({ theme }) => theme.colors.borderStrong};
  }
`;

export const StageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-content: start;
  gap: ${({ theme }) => theme.spacing.md};

  @container (max-width: 720px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const StageStat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
`;
