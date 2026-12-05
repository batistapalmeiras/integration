// React
import { ReactNode } from 'react';
// Local
import { Text } from '../../styles/Hint';

export function Hint({ children }: { children: ReactNode }) {
  return <Text>{children}</Text>;
}
