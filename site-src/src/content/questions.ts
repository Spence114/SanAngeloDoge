// Open Questions: what the public record does not answer yet. Each card names the office that
// can answer. Status moves from "Not yet asked" to "Asked" (with the date), then "Answered" with
// their reply quoted, "No reply", or "Resolved".

import type { GovId } from "./governments.ts";

export type QStatus = "Not yet asked" | "Asked" | "Answered" | "No reply" | "Resolved";

export interface Question {
  id: string;
  gov: GovId[];
  topic: "Debt" | "Budgets" | "Investments" | "Audits" | "Records" | "Schools" | "Contracts" | "Privacy" | "Incentives";
  q: string;
  record: string;
  who: string;
  status: QStatus;
  asked?: string;
  answer?: string;
  unv?: boolean;
}

// Questions are asked of each office privately first. One is posted here only if it goes
// unanswered, and only after Spencer approves it. The working list lives in the project doc
// platform-plan/private-followups-2026-12.md, not in this public repository.
export const QUESTIONS: Question[] = [];
