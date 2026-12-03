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

export const QUESTIONS: Question[] = [
  {
    id: "city-voted-debt",
    gov: ["city"],
    topic: "Debt",
    q: "How much of the City's debt still owed was approved by voters?",
    record: "Since 2020 the City has used certificates of obligation and tax notes. Texas lets a council issue these without an election unless 5% of voters petition for one. The state's debt data does not say which debt went to a vote. {{c:city-record-review,tx-lgc-271-049}}",
    who: "City Finance Department",
    status: "Not yet asked",
  },
  {
    id: "city-refunding",
    gov: ["city"],
    topic: "Debt",
    q: "What did the older bonds behind the City's $53.8 million in refinancing pay for?",
    record: "The state lists $53.8 million of City debt as refunding: new bonds sold to pay off older ones, usually at a lower rate. It does not list what the older bonds built. {{c:brb-san-angelo}}",
    who: "City Finance Department",
    status: "Not yet asked",
  },
  {
    id: "city-streets",
    gov: ["city"],
    topic: "Debt",
    q: "Which streets and projects does the City's $67.0 million in transportation debt cover?",
    record: "The state's category is transportation. The City's certificates of obligation in 2020 and 2022 were for streets. A project list is not part of the state data. {{c:brb-san-angelo,city-record-review}}",
    who: "City Finance Department, Public Works",
    status: "Not yet asked",
  },
  {
    id: "saisd-bond-interest",
    gov: ["saisd"],
    topic: "Investments",
    q: "How is the interest on unspent bond money used?",
    record: "$361.5 million of bond money was in the construction fund on Sep 30, 2026, earning about $1.2 million that month. Federal rules can require earnings above the bond rate to be paid back. {{c:saisd-invest-sep2026}}",
    who: "SAISD Financial Services",
    status: "Not yet asked",
  },
  {
    id: "flock-sharing",
    gov: ["city"],
    topic: "Privacy",
    q: "Which agencies can search San Angelo's plate camera records, and how long are records kept?",
    record: "Flock and Axon each let the agency choose how long records are kept and whom to share them with. Axon's default is 30 days, with no maximum. The City's 2025 Flock packet does not say which settings SAPD uses. {{c:flock-blog-how,aclu-2026-08-25-axon,cc-packet-2025-10-07}}",
    who: "San Angelo Police Department",
    status: "Not yet asked",
  },
];
