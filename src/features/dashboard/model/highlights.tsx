// Local
import { CARD_CHROME_WIDTH, LABEL_CHAR_WIDTH } from './constants';
import { Highlight } from './types';

export function minCardWidth(items: Highlight[]): number {
  const longest = Math.max(...items.map((item) => item.label.length));
  return Math.ceil(longest * LABEL_CHAR_WIDTH + CARD_CHROME_WIDTH);
}
