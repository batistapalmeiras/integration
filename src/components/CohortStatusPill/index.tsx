// Local
import { COHORT_STATUS_LABELS, CohortStatus } from "../../domain/classesRoster";
import { TonePill } from "../StatusPill";

interface Props {
  status: CohortStatus;
  detail?: string;
}

export function CohortStatusPill({ status, detail }: Props) {
  const label = COHORT_STATUS_LABELS[status];
  return (
    <TonePill $tone={status === "active" ? "success" : "neutral"}>
      {detail ? `${label} · ${detail}` : label}
    </TonePill>
  );
}
