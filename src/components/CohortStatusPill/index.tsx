// Local
import { COHORT_STATUS_LABELS, CohortStatus } from "../../domain/classesRoster";
import { TonePill } from "../StatusPill";

interface ICohortStatusPillProps {
  status: CohortStatus;
  detail?: string;
}

export function CohortStatusPill({ status, detail }: ICohortStatusPillProps) {
  const label = COHORT_STATUS_LABELS[status];
  return (
    <TonePill $tone={status === "active" ? "success" : "neutral"}>
      {detail ? `${label} · ${detail}` : label}
    </TonePill>
  );
}
