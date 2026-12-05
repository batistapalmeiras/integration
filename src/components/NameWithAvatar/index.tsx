// React
import { ReactNode } from 'react';
// Libs
import styled from 'styled-components';
// Local
import { Avatar, LIST_AVATAR_SIZE } from '../Avatar';

const Wrap = styled.span`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  min-width: 0;
  max-width: 100%;
`;

const AvatarSlot = styled.span<{ $hideBelowTablet?: boolean }>`
  display: ${({ $hideBelowTablet }) => ($hideBelowTablet ? 'none' : 'inline-flex')};

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: inline-flex;
  }
`;

const Text = styled.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: 0;
`;

const Name = styled.span`
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

interface INameWithAvatarProps {
  name: string;
  avatar?: ReactNode;
  hideAvatarBelowTablet?: boolean;
  children?: ReactNode;
}

export function NameWithAvatar({ name, avatar, hideAvatarBelowTablet, children }: INameWithAvatarProps) {
  return (
    <Wrap>
      <AvatarSlot $hideBelowTablet={hideAvatarBelowTablet}>
        {avatar ?? <Avatar name={name} size={LIST_AVATAR_SIZE} />}
      </AvatarSlot>
      <Text>
        <Name>{name}</Name>
        {children}
      </Text>
    </Wrap>
  );
}
