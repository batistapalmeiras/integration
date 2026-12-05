// React
import { ReactNode } from 'react';
// Libs
import { LucideIcon } from 'lucide-react';
// Local
import { Action, Badge, Body, Frame, Item, Label, Panel } from './styles';

interface IInfoLineProps {
  icon: LucideIcon;
  label?: string;
  empty?: boolean;
  action?: ReactNode;
  children: ReactNode;
}

export function InfoLine({ icon: Icon, label, empty = false, action, children }: IInfoLineProps) {
  return (
    <Item $empty={empty}>
      <Badge $empty={empty}>
        <Icon size={18} aria-hidden="true" />
      </Badge>
      <Body>
        {label && <Label>{label}</Label>}
        {children}
      </Body>
      {action && <Action>{action}</Action>}
    </Item>
  );
}

export function InfoPanel({ children }: { children: ReactNode }) {
  return (
    <Frame>
      <Panel>{children}</Panel>
    </Frame>
  );
}
