// Published reports. Analysis and opinion by Spencer Matthews, kept apart from the data pages.
// PDFs are served from sanangelodoge.com/reports/. The deploy workflow copies them in from the
// old uploads folder on its first run (see .github/reports.txt in the site repo).

export type ReportTopic = "data-centers" | "beacon" | "skybox" | "cipher" | "finances" | "opinion";

export interface Report {
  id: string;
  /** First-page preview image. */
  thumb?: string;
  date: string;
  title: string;
  desc: string;
  url: string;
  format: "PDF" | "Web page";
  kind: "Analysis" | "Briefing" | "Opinion" | "Letter";
  length?: string;
  topics: ReportTopic[];
  update?: string;
}

const UP = "https://sanangelodoge.com/reports";
const TH = "/assets/reports";

export const REPORTS: Report[] = [
  {
    id: "goodfellow",
    date: "Dec 2, 2026",
    title: "Goodfellow and the data centers: housing comes first",
    desc: "What a large data center build did to rent in Abilene and at Dyess Air Force Base, what is proposed near Goodfellow, and the federal review that applies to a foreign tenant. Five things to ask for before construction.",
    url: `${UP}/goodfellow-housing-and-federal-review.pdf`,
    thumb: `${TH}/goodfellow-housing-and-federal-review.webp`,
    format: "PDF",
    kind: "Analysis",
    length: "3 pages",
    topics: ["data-centers", "beacon", "cipher", "skybox"],
    update:
      "This replaces our Aug 14, 2026 report on Goodfellow, which we have withdrawn. Its Cipher ownership figures were out of date, and several of its arguments did not depend on where a data center is built. The original remains online behind a withdrawal notice, as a record.",
  },
  {
    id: "beacon-darby-letter",
    date: "Nov 3, 2026",
    title: "Letter to Rep. Drew Darby on Beacon's October 21 response",
    desc: "Beacon's reply to Rep. Darby gave no emissions figures. This letter lays out what its own TCEQ filings show on ammonia, particulates, and engine count, and asks that the power plant be sited away from San Angelo.",
    url: `${UP}/beacon-letter-to-rep-darby.pdf`,
    thumb: `${TH}/beacon-letter-to-rep-darby.webp`,
    format: "PDF",
    kind: "Letter",
    length: "1 page",
    topics: ["data-centers", "beacon"],
  },
  {
    id: "westline-brief",
    date: "Jun 2026",
    title: "Beacon's gas plant: what the air permit asks for",
    desc: "Beacon's gas plant application in brief: scale, air, water, gas supply, and the steps residents can take in TCEQ's process.",
    url: `${UP}/beacon-air-permit-briefing.pdf`,
    thumb: `${TH}/beacon-air-permit-briefing.webp`,
    format: "PDF",
    kind: "Briefing",
    topics: ["data-centers", "beacon"],
    update:
      "The applicant's own air modeling puts the plant at 2,409 megawatts net, enough for roughly 480,000 homes by our estimate. The 2.7 gigawatts and 600,000 homes in this briefing were our earlier estimates. {{c:westline-modeling-protocol,eip-0625,our-analysis}}",
  },
  {
    id: "beacon-noise",
    date: "Aug 2026",
    title: "How loud would it be? Beacon noise screening",
    desc: "Calculated sound levels from the engine maker's data at the Boys Ranch, Foster Park, The Four56 Church, and the edge of town.",
    url: `${UP}/beacon-noise-screening.pdf`,
    thumb: `${TH}/beacon-noise-screening.webp`,
    format: "PDF",
    kind: "Analysis",
    length: "2 pages",
    topics: ["data-centers", "beacon"],
  },
  {
    id: "beacon-chemicals",
    date: "Jul 2026",
    title: "Beacon: the complete chemical list",
    desc: "All 69 chemicals in Beacon's air permit application, from the applicant's own calculation workbook, ranked by pounds per hour, with the state's health screening level and how each one was cleared.",
    url: `${UP}/beacon-chemical-list.pdf`,
    thumb: `${TH}/beacon-chemical-list.webp`,
    format: "PDF",
    kind: "Briefing",
    length: "3 pages",
    topics: ["data-centers", "beacon"],
  },
  {
    id: "due-diligence",
    date: "Jun 2026",
    title: "Data centers due diligence: a city, county, and state assessment",
    desc: "Financing, power, water, and governance for the Skybox, Cipher, and Beacon proposals, with actions for council, commissioners, and legislators.",
    url: `${UP}/data-center-due-diligence.pdf`,
    thumb: `${TH}/data-center-due-diligence.webp`,
    format: "PDF",
    kind: "Analysis",
    topics: ["data-centers", "skybox", "cipher", "beacon"],
    update:
      "The land use rules the City adopted May 19, 2026 set a 300-foot building setback from residentially zoned property, not the 200 feet the report gives; 200 feet is the limit for ground equipment such as generators and cooling units. {{c:city-landuse-ord,cc-minutes-2026-05-19}} The City adopted its data center water ordinance Jun 16, 2026, 7-0. {{c:city-water-ord,cc-minutes-2026-06-16}} HB 3970 (2025) passed the Texas House but did not become law. {{c:tlo-hb3970-engrossed,tlo-hb3970-history}}",
  },
  {
    id: "school-bond-letter",
    date: "2025",
    title: "Open letter on the San Angelo school bond",
    desc: "An analysis of the 2025 SAISD bond before the vote. Current bond figures are on the Finances page.",
    url: `${UP}/saisd-bond-open-letter.pdf`,
    thumb: `${TH}/saisd-bond-open-letter.webp`,
    format: "PDF",
    kind: "Analysis",
    topics: ["finances"],
  },
];

export const IN_PROGRESS = [
  { title: "Flock license plate cameras", kind: "Analysis" },
  { title: "Local Fourth Amendment concerns", kind: "Analysis" },
  { title: "Accounts payable: where the money goes", kind: "Data" },
  { title: "Vendor analysis", kind: "Data" },
  { title: "Property tax levels", kind: "Data" },
  { title: "Society and the risks of AI", kind: "Opinion" },
  { title: "Abolishing the property tax", kind: "Opinion" },
  { title: "Economic gardening strategy", kind: "Opinion" },
  { title: "Free trade zones", kind: "Opinion" },
  { title: "Voter roll review", kind: "Data" },
];

export const byTopic = (t: ReportTopic) => REPORTS.filter((r) => r.topics.includes(t));
export const byId = (...ids: string[]) => ids.map((id) => REPORTS.find((r) => r.id === id)).filter((r): r is Report => !!r);
