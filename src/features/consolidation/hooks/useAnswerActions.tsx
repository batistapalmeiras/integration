// Local
import { ConsolidationAnswer, ConsolidationItem } from '../../../domain/consolidation';
import { refreshConsolidations } from '../../../queries/consolidations';
import { answerConsolidation, redirectConsolidation } from '../../../repositories/consolidations';

export function useAnswerActions({ id, kind }: ConsolidationItem) {
  const answer = async (value: ConsolidationAnswer) => {
    await answerConsolidation(id, value);
    await refreshConsolidations();
  };

  const redirect = async (targetId: string) => {
    await redirectConsolidation(id, kind, targetId);
    await refreshConsolidations();
  };

  return { answer, redirect };
}
