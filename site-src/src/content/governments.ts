// One page per local government. Figures carry citation tokens; pink (unv) marks anything
// not yet rechecked against its source document.

import type { KeyPoint } from "../render/components.ts";
import type { IconName } from "../render/icons.ts";
import type { Route } from "../render/html.ts";

export type GovId = "city" | "county" | "saisd" | "appraisal" | "devcorp";

export interface WatchItem {
  /** Short label, set as a heading. */
  k: string;
  /** Large figure. */
  fig?: string;
  /** One or two plain sentences, may hold citation tokens. */
  v: string;
  unv?: boolean;
}

export interface RecordRow {
  what: string;
  status: "yes" | "no" | "unk";
  note: string;
}

export interface GovPage {
  id: GovId;
  name: string;
  short: string;
  icon: IconName;
  tone: "city" | "county" | "saisd" | "ink";
  kicker: string;
  lede: string;
  /** One or two plain sentences: the point of the page. */
  bottom: string;
  who: string;
  keys: KeyPoint[];
  watch: WatchItem[];
  watchNote?: string;
  records: RecordRow[];
  recordsNote: string;
  find: Array<{ label: string; url: string }>;
  related: Array<{ route: Route; label: string; desc: string; icon: IconName; anchor?: string }>;
  /** Extra section rendered after "What to know", by id. */
  extra?: "bonds" | "appraisal" | "devcorp";
}

export const GOV_PAGES: Record<GovId, GovPage> = {
  city: {
    id: "city",
    name: "City of San Angelo",
    short: "City",
    icon: "city",
    tone: "city",
    kicker: "Government",
    bottom: "The City owes $265.9 million and finished last year $6.1 million short. This year's General Fund budget is balanced as adopted, and a new street fee begins in January. {{c:brb-san-angelo,city-budget-fy2027,city-row-fee-page}}",
    lede: "The City runs police, fire, water, sewer, streets, parks, and the airport. The City Council sets the budget and the tax rate, and hires the City Manager, who runs day-to-day operations.",
    who: "City Council. Agendas, packets, minutes, and video are on the City's CivicClerk portal.",
    keys: [
      { kicker: "Debt", big: "$265.9M", text: "Owed on Aug 31, 2025, repaid through 2048.", tone: "city", cite: ["brb-san-angelo", "brb-san-angelo-schedule"] },
      { kicker: "Budget", big: "$104.1M", text: "General Fund for FY2027, balanced as adopted.", tone: "ink", cite: ["city-budget-fy2027"] },
      { kicker: "Tax rate", big: "$0.7947", text: "Per $100 of taxable value, unchanged for FY2027.", tone: "ink", cite: ["city-budget-fy2027"] },
      { kicker: "Pensions", big: "$175.8M", text: "Owed to pensions and retiree health beyond what the plans hold.", tone: "county", cite: ["city-acfr-fy2025"] },
    ],
    watch: [
      { k: "Last year ran short", fig: "-$6.1M", v: "The FY2026 budget, after revisions during the year, spent $6.1 million more than it took in. {{c:city-budget-fy2027}}" },
      { k: "Health insurance", fig: "+71%", v: "The City's contribution to the active employee health plan rises from $7.16 million to $12.27 million in one year. The health fund was $4.13 million in the red as of June 2026. {{c:city-budget-fy2027}}" },
      { k: "New street fee", fig: "$8.75/mo", v: "Per home, first billed Jan 1, 2027. Adopted 4 to 3. Street costs moved out of the General Fund into a new Right of Way Fund. {{c:city-row-fee-page,cc-minutes-2026-09-15}}" },
      { k: "Firefighter pension", fig: "60.7%", v: "Funded at its Dec 31, 2023 valuation. The state has listed it as at risk of needing a funding restoration plan. {{c:city-acfr-fy2025,prb-fsrp-2026-07}}" },
      { k: "Water and sewer plants", fig: "$171.9M", v: "Capital plan estimates for the water treatment plant, water reclamation, and the Lake Nasworthy sewer. {{c:cc-packet-2023-07-06}}" },
      { k: "Debt approved by Council", fig: "8 issues", v: "Certificates of obligation and tax notes issued since 2020. Texas lets a council approve these without an election unless voters petition for one. {{c:city-record-review,tx-lgc-271-049}}", unv: true },
    ],
    records: [
      { what: "Council agendas, packets, and minutes", status: "yes", note: "Posted on CivicClerk, with video." },
      { what: "Annual audits (ACFR)", status: "yes", note: "The FY2024 and FY2025 reports are on the City's website." },
      { what: "Adopted budget", status: "yes", note: "The FY2027 operating budget is on the City's website." },
    ],
    recordsNote: "Where to find the City's records online. Anything not posted can be requested through the City's records portal. {{c:city-record-review,city-acfr-fy2025,city-budget-fy2027}}",
    find: [
      { label: "CivicClerk: agendas, minutes, and video", url: "https://sanangelotx.portal.civicclerk.com/" },
      { label: "Records requests", url: "https://sanangelotx.mycusthelp.com/WEBAPP/_rs/supporthome.aspx" },
    ],
    related: [
      { route: "debt", label: "City debt", desc: "How it grew and what it pays for", icon: "debt" },
      { route: "budgets", label: "City budget", desc: "This year's plan and last year's gap", icon: "budget" },
      { route: "privacy", label: "Police cameras", desc: "The City's police camera and drone contracts", icon: "camera" },
      { route: "skybox", label: "Skybox data center", desc: "Proposed on city-owned land", icon: "server" },
      { route: "devcorp", label: "Development Corporation", desc: "The City's half-cent sales tax", icon: "devcorp" },
      { route: "alerts", label: "Zoning alerts", desc: "City zoning changes near you", icon: "alert" },
    ],
  },

  county: {
    id: "county",
    name: "Tom Green County",
    short: "County",
    icon: "county",
    tone: "county",
    kicker: "Government",
    bottom: "The County is paying for one-time projects out of savings this year, so its reserves go from $39.4 million to $21.9 million. Its employee pension plan is fully funded. {{c:county-budget-fy2027,county-afr-2025}}",
    lede: "The County runs the courts, the jail, the Sheriff's Office, county roads, elections, and property records. The Commissioners Court, four commissioners and the County Judge, sets the budget and the tax rate.",
    who: "Commissioners Court. It meets most Tuesdays. Minutes since 2008 and meeting video since 2019 are online.",
    keys: [
      { kicker: "Debt", big: "$43.95M", text: "Owed on Aug 31, 2026, after a 2025 refinancing.", tone: "county", cite: ["county-auditor-aug2026"] },
      { kicker: "Budget gap", big: "-$17.4M", text: "FY2027 spending over revenue, mostly one-time projects.", tone: "ink", cite: ["county-budget-fy2027"] },
      { kicker: "Reserves", big: "$39.4M to $21.9M", text: "The cushion the budget spends down this year.", tone: "ink", cite: ["county-budget-fy2027"] },
      { kicker: "Tax rate", big: "$0.46825", text: "Per $100 for FY2027, down slightly, but above the break-even rate.", tone: "ink", cite: ["county-budget-fy2027", "county-tax-notice-2026"] },
    ],
    watch: [
      { k: "One-time projects", fig: "$17.0M", v: "Most of this year's $17.4 million gap is buildings, equipment, and other one-time costs, paid from reserves rather than ongoing revenue. {{c:county-budget-fy2027}}" },
      { k: "Pension", fig: "100.3%", v: "The County's retirement plan held slightly more than it owed at its Dec 31, 2024 measurement: $170.8 million in assets against $170.3 million owed. {{c:county-afr-2025}}" },
      { k: "Refinanced debt", fig: "$43.95M", v: "The County refinanced older debt in September 2025. After a year of payments it reports $43.95 million owed as of Aug 31, 2026. {{c:county-auditor-aug2026,brb-tgc}}" },
    ],
    records: [
      { what: "Commissioners Court minutes", status: "yes", note: "Online from 2008, with roll-call votes. About a week behind, which is normal." },
      { what: "Meeting video", status: "yes", note: "On CivicClerk since late 2019." },
      { what: "Auditor and Treasurer monthly reports", status: "yes", note: "Posted on the Auditor's and Treasurer's pages." },
      { what: "Weekly bills paid (check runs)", status: "yes", note: "Posted on the Treasurer's page." },
      { what: "Annual financial report (audit)", status: "yes", note: "The FY2025 audited report is on the County's website." },
    ],
    recordsNote: "Where to find the County's records online, as of Sept 16, 2026. {{c:county-records-review,county-afr-2025}}",
    find: [
      { label: "Commissioners Court minutes (Destiny)", url: "https://public.destinyhosted.com/agenda_publish.cfm?id=86647" },
      { label: "Meeting video (CivicClerk)", url: "https://tomgreencotx.portal.civicclerk.com/" },
      { label: "Financial Transparency page", url: "https://www.tomgreencountytx.gov/page/ft.FinancialTransparency" },
    ],
    related: [
      { route: "budgets", label: "County budget", desc: "The $17.4M gap and the reserves", icon: "budget" },
      { route: "taxes", label: "County tax rate", desc: "Lower rate, more money", icon: "taxes" },
      { route: "beacon", label: "Beacon data center", desc: "On county land near Dove Creek", icon: "server" },
      { route: "cipher", label: "Cipher data center", desc: "On county land near Red Creek", icon: "server" },
    ],
  },

  saisd: {
    id: "saisd",
    name: "San Angelo ISD",
    short: "SAISD",
    icon: "isd",
    tone: "saisd",
    kicker: "Government",
    bottom: "The school district borrowed $385 million in 2025 and will pay $424 million in interest on it through 2055. It spends less per student than the state average, and fewer students are enrolling. {{c:saisd-hb1378,saisd-efficiency-audit-2024}}",
    lede: "San Angelo's public school district: what it spends per student, its 2025 school bonds, and what it owes. An elected Board of Trustees sets the budget and the tax rate and hires the superintendent. Most of its money comes from the state.",
    who: "Board of Trustees. Agendas, minutes, and attachments since 2005 are on BoardBook.",
    keys: [
      { kicker: "Debt", big: "$446.8M", text: "Owed on Aug 31, 2025, repaid through 2055.", tone: "saisd", cite: ["saisd-hb1378"] },
      { kicker: "Interest", big: "$436.5M", text: "Interest still to pay on that debt, almost as much as the debt itself.", tone: "ink", cite: ["saisd-hb1378"] },
      { kicker: "Per student", big: "$10,882", text: "Operating spending per student in 2022-23. State average $12,382.", tone: "ink", cite: ["saisd-efficiency-audit-2024"] },
      { kicker: "Budget gap", big: "-$3.3M", text: "2026-27 spending over revenue, covered from savings.", tone: "ink", cite: ["saisd-budget-2026-27"] },
    ],
    watch: [
      { k: "Enrollment", fig: "-8%", v: "From 14,100 students in 2021 to 13,004 in 2025, as the district reports it. {{c:saisd-transparency}}", unv: true },
      { k: "Teacher pay", fig: "$53,477", v: "Average teacher salary in 2022-23, against a state average of $60,716. {{c:saisd-efficiency-audit-2024}}" },
      { k: "Unspent bond money", fig: "$361.5M", v: "Still in the construction fund on Sep 30, 2026, earning interest while it waits to be spent. {{c:saisd-invest-sep2026}}" },
    ],
    records: [
      { what: "Board agendas, minutes, and attachments", status: "yes", note: "On BoardBook from 2005." },
      { what: "Monthly check registers", status: "yes", note: "Posted monthly from Sept 2020, as spreadsheets." },
      { what: "Records requests", status: "yes", note: "Public requests and responses are listed on NextRequest." },
    ],
    recordsNote: "Where to find the district's records online, as of October 2026. {{c:saisd-transparency,saisd-boardbook,saisd-nextrequest}}",
    find: [
      { label: "Board meetings (BoardBook)", url: "https://meetings.boardbook.org/Public/Organization/899" },
      { label: "Financial Transparency page", url: "https://www.saisd.org/departments/financial-services/financial-transparency" },
      { label: "Records requests (NextRequest)", url: "https://sanangeloisdtx.nextrequest.com" },
    ],
    related: [
      { route: "debt", label: "All local debt", desc: "The combined picture", icon: "debt" },
      { route: "taxes", label: "School tax rate", desc: "$1.0638 per $100", icon: "taxes" },
    ],
    extra: "bonds",
  },

  appraisal: {
    id: "appraisal",
    name: "Tom Green County Appraisal District",
    short: "Appraisal District",
    icon: "appraisal",
    tone: "ink",
    kicker: "Government",
    bottom: "The Appraisal District decides what your property is worth. Every tax bill starts there. If your value looks too high, you can protest, usually by May 15. {{c:tx-tax-41-44}}",
    lede: "The Appraisal District sets the value of every property in the county. Every tax bill starts there: each government's rate is applied to the value the District sets. It does not set tax rates.",
    who: "A board of directors chosen by the local taxing units and voters. An appeal board hears protests.",
    keys: [
      { kicker: "Taxable value", big: "$11.38B", text: "All taxable property in the county for 2025, up 6.7%.", tone: "ink", cite: ["tgcad-annual-2025", "tgcad-annual-2024"] },
      { kicker: "Budget", big: "$3.92M", text: "Proposed for 2027, up 3.1%. The local governments pay for it.", tone: "ink", cite: ["tgcad-budget-2027", "tgcad-impact-2027"] },
      { kicker: "School values", big: "-3.8%", text: "SAISD's taxable value fell in 2025 as larger state homestead exemptions took effect.", tone: "saisd", cite: ["tgcad-annual-2025", "tgcad-annual-2024"] },
    ],
    watch: [
      { k: "Exemptions", fig: "+39.9%", v: "Value removed from SAISD's tax roll by exemptions rose in 2025, mostly the state's larger homestead exemption. The state makes up most of that money to the school district. {{c:tgcad-annual-2025,tgcad-annual-2024}}", unv: true },
    ],
    records: [
      { what: "Proposed budget", status: "yes", note: "Posted with a budget impact statement." },
      { what: "Board agendas", status: "yes", note: "Posted on the District's website." },
      { what: "Annual report and certified values", status: "yes", note: "Posted for 2024 and 2025." },
    ],
    recordsNote: "Where to find the District's records online, as of October 2026. {{c:tgcad-site,tgcad-budget-2027}}",
    find: [{ label: "Appraisal District website", url: "https://www.southwestdatasolution.com/webindex.aspx?dbkey=TOMGREENCAD" }],
    related: [
      { route: "appraisal-check", label: "Appraisal check", desc: "Join the list for early access", icon: "appraisal" },
      { route: "taxes", label: "Tax rates", desc: "What each government charges", icon: "taxes" },
    ],
    extra: "appraisal",
  },

  devcorp: {
    id: "devcorp",
    name: "City of San Angelo Development Corporation",
    short: "Development Corporation",
    icon: "devcorp",
    tone: "ink",
    kicker: "Government",
    bottom: "A half-cent of every sales tax dollar, about $12.8 million in FY2025, goes to this City-created corporation for economic development and voter-approved projects such as water supply. Its monthly statements list each payment. {{c:cosadc-financials}}",
    lede: "A City-created corporation that spends a half-cent sales tax on economic development and voter-approved projects such as water supply. Its board approves grants to businesses and organizations.",
    who: "A board appointed by City Council. Its agendas and financial statements are on the City's CivicClerk portal.",
    keys: [
      { kicker: "Sales tax", big: "$12.8M", text: "Its half-cent sales tax in FY2025, up from $11.2M in FY2022.", tone: "ink", cite: ["cosadc-financials"] },
      { kicker: "Savings", big: "$29.0M", text: "Unassigned fund balance in Jul 2026, up from $20.7M in May 2025.", tone: "ink", cite: ["cosadc-financials", "our-analysis"] },
      { kicker: "Chamber", big: "$476K", text: "Paid each year to the San Angelo Chamber of Commerce.", tone: "ink", cite: ["cosadc-financials"] },
    ],
    watch: [
      { k: "Largest payments", fig: "$1.0M", v: "To Angelo State University in Aug 2025. Other large payments went to Skyline Aviation ($500,000 of a $1 million award) and True Lightning. {{c:cosadc-financials}}", unv: true },
      { k: "Transfers to the City", fig: "$4.4M", v: "Transferred in April 2026 for water supply, debt payments, and water rights. {{c:cosadc-financials}}", unv: true },
      { k: "Housing", fig: "$536K", v: "To Galilee Community Development for affordable housing and residential flood relief. {{c:cosadc-financials}}", unv: true },
    ],
    watchNote: "These figures were read from scanned monthly statements and are being rechecked.",
    records: [
      { what: "Monthly financial statements with payments", status: "yes", note: "Approved by the board each month; many are scanned images." },
      { what: "Board agendas and packets", status: "yes", note: "On the City's CivicClerk portal." },
    ],
    recordsNote: "From our review of board packets, May 2025 to Jul 2026. {{c:cosadc-financials,city-record-review}}",
    find: [{ label: "CivicClerk: board agendas and packets", url: "https://sanangelotx.portal.civicclerk.com/" }],
    related: [
      { route: "city", label: "City of San Angelo", desc: "The City that created it", icon: "city", },
      { route: "budgets", label: "Budgets", desc: "What each government plans to spend", icon: "budget" },
    ],
    extra: "devcorp",
  },
};
