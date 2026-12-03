import { SITE } from "../config.ts";
import {
  COURTS,
  LOCAL_PLAN,
  PV_DOCS,
  PV_FACTS,
  PV_QUESTIONS,
  PV_QUESTIONS_NOTE,
  PV_TODO,
  RIGHTS,
  RIGHTS_AFTER,
  RIGHTS_INTRO,
  RIGHTS_NOTE,
  RIGHTS_PREFACE,
  SAPD_CALLOUT,
  SAPD_MEETINGS,
  STANCE,
  STANCE_AFTER,
  TECH_TIMELINE,
  TEXAS_LAW,
} from "../content/privacy.ts";
import {
  BUILD_INTRO,
  COURTS_AFTER,
  COURTS_INTRO,
  ESSAY_LEDE,
  FOURTH_LEAD,
  FOURTH_TEXT,
  GENERAL_WARRANT,
  MAP_INTRO,
  NATURAL_RIGHT,
  OBJECTIONS,
  OBJECTIONS_TITLE,
  PART_ONE_NOTE,
  PART_ONE_TITLE,
  PART_THREE_NOTE,
  PART_THREE_TITLE,
  PART_TWO_NOTE,
  PART_TWO_TITLE,
  PATTERN,
  PRINCIPLES,
  PRINCIPLES_TITLE,
  SPEND_INTRO,
  VOICES,
} from "../content/privacy-essay.ts";
import { bullets, docs, facts, pageHead, prose, questions, section, timeline } from "../render/components.ts";
import { anchorLink, type Ctx, ext, rich } from "../render/html.ts";
import { hbars } from "../render/charts.ts";
import { moreHead, nextStep } from "../render/guide.ts";
import { leadersBox } from "../render/rights.ts";

/** A plain heading that opens each part of the page. */
function partHead(n: string, title: string, note: string): string {
  return `<div class="wrap part-head"><p class="part-k">${n}</p><h2 class="part-t">${title}</h2><p class="part-n">${note}</p></div>`;
}

export function privacyPage(ctx: Ctx): string {
  const principles = () => `<ol class="principles">${PRINCIPLES.map(
    (p, i) => `<li><span class="pr-n mono">${i + 1}</span><p>${anchorLink(ctx, "privacy", p.id, `<b>${p.k}</b>`)} ${p.v}</p></li>`,
  ).join("")}</ol>`;

  const fourth = () => `${prose(ctx, [FOURTH_LEAD])}
    <blockquote class="pq"><p>${FOURTH_TEXT}</p><cite>${rich(ctx, "U.S. Constitution, Amendment IV, ratified 1791 {{c:us-const-4a}}")}</cite></blockquote>
    ${prose(ctx, GENERAL_WARRANT)}`;

  const courts = () => `${prose(ctx, COURTS_INTRO)}
    <h3 class="sub-h">Since then</h3>${timeline(ctx, COURTS)}
    ${prose(ctx, COURTS_AFTER)}
    <h3 class="sub-h">What Texas law says</h3>${prose(ctx, TEXAS_LAW)}
    <p class="note">General information about court rulings and the law, not legal advice.</p>`;

  const objections = () => `<div class="objs">${OBJECTIONS.map((o) => `<div class="obj"><h3>${o.q}</h3><p>${rich(ctx, o.a)}</p></div>`).join("")}</div>`;

  const mapUrl = "https://maps.deflock.org/?lat=31.4748&lng=-100.4362&zoom=10.96";
  const map = () => `${prose(ctx, [MAP_INTRO])}
  <figure class="ext-map">
    <div class="ext-map-frame" data-embed-src="${mapUrl}" data-embed-title="Live DeFlock map of license plate reader cameras around San Angelo">
      <img src="/assets/maps/deflock-san-angelo.webp" width="1600" height="1210" loading="lazy" decoding="async" alt="Map of San Angelo with dots marking license plate reader cameras reported to DeFlock, clustered along the main roads and highways into town">
      <button type="button" class="btn ext-map-load">Load the live map</button>
    </div>
    <figcaption>${rich(ctx, "Map: DeFlock, a crowdsourced map built from OpenStreetMap data (© OpenStreetMap contributors). Volunteers report each camera; I have not checked every location. Screenshot taken Dec 2, 2026. {{c:deflock-map}}")} The live map loads from maps.deflock.org only when you press the button. ${ext("https://deflock.org", "About DeFlock")} · ${ext(mapUrl, "Open the full map")}</figcaption>
  </figure>`;

  const plan = `<ol class="lplan">${LOCAL_PLAN.map((x, i) => `<li><span class="lp-n mono">${i + 1}</span><h3>${x.k}</h3><p>${x.v}</p></li>`).join("")}</ol>`;
  // STANCE[2] and STANCE[3] are the local-system and keep-it-local paragraphs.
  const build = () => `${prose(ctx, [BUILD_INTRO, STANCE[2], STANCE[3]])}
    <h3 class="sub-h">How a local system would work</h3>
    ${plan}
    ${prose(ctx, STANCE_AFTER)}
    <h3 class="sub-h">Working with SAPD</h3>
    ${prose(ctx, [SAPD_CALLOUT.paras[0], SAPD_MEETINGS[0], SAPD_MEETINGS[1], SAPD_CALLOUT.paras[1]])}
    <p class="note">${SAPD_CALLOUT.note} The rest is my own account of the meetings. I build AI systems and am helping SAPD decide how to choose a local company to build this system. ${anchorLink(ctx, "about", "disclosure", "Read the disclosure")}</p>`;

  // Police technology spending. Per-year figures are our arithmetic from the contract totals and payment schedules.
  const axonChart = hbars({
    aria: "What SAPD pays Axon each year under each contract: about $336,000 a year under the 2019 contract, $749,000 under the 2024 renewal, and $1.23 million under the 2026 contract, of which about $1.02 million is the City's share.",
    max: 1.5e6,
    step: 0.5e6,
    tick: (v) => (v === 0 ? "$0" : `$${v / 1e6}M`),
    legend: [
      { cls: "p", label: "City pays" },
      { cls: "r", label: "Expected grants (not guaranteed)" },
    ],
    rows: [
      { label: "2019 contract", sub: "$1.68M over 5 years", segs: [{ v: 336379, cls: "p", title: "$336,379 a year" }], value: "$336K" },
      { label: "2024 renewal", sub: "$3.74M over 5 years", segs: [{ v: 748749, cls: "p", title: "$748,749 a year" }], value: "$749K", valueCls: "" },
      { label: "2026 contract", sub: "$8.80M over 8 years", segs: [{ v: 1019075, cls: "p", title: "$1,019,075 a year, City share" }, { v: 208065, cls: "r", title: "$208,065 a year, expected grants" }], value: "$1.23M" },
    ],
  });
  const spend = () => `${prose(ctx, SPEND_INTRO)}
    <div class="spend-stack">
      <div class="fin-card"><h3>What SAPD pays Axon each year</h3>${axonChart}
        <p class="note">${rich(ctx, "Each contract total divided by its years of payments. Under the 2026 contract the City pays $0 in year one, then $1,019,075 a year from December 2027 through December 2033. {{c:cc-agenda-2019-10-01}} {{c:cc-packet-2020-05-19}} {{c:cc-packet-2024-08-19}} {{c:cc-packet-2026-11-17}}")}</p>
      </div>
    </div>
    <h3 class="sub-h">The contracts</h3>${facts(ctx, PV_FACTS)}
    <h3 class="sub-h">Timeline</h3>${timeline(ctx, TECH_TIMELINE)}
    <p class="note">${rich(ctx, "<b>Why these costs are hard to find.</b> Police technology is approved one contract at a time, not as a line in the yearly budget, and the budget book does not name Axon or Flock. The 2024 Axon renewal was paid from a short-term tax note, Series 2024, repaid from property taxes. The 2026 contract runs eight years, longer than any single budget; Council approved it 6 to 0 on Nov 17, 2026. {{c:cc-packet-2024-08-19}} {{c:sal-2026-11-20-axon}}")}</p>`;

  const county = () => prose(ctx, [
    "In the year ended Sept 30, 2025, Tom Green County paid Axon $120,997 in nine payments, recorded as equipment. The check register does not name the office that received it. {{c:tgc-checkruns-fy2025}}",
    "In August 2026 the Commissioners Court voted 4 to 1 to accept part of a $127,762 state grant for a vehicle theft investigator and to strip out the money for Flock cameras. The Sheriff's Office told the court it would install the cameras from its own budget. {{c:sal-2026-08-sheriff-flock}}",
    "I have not yet found the County's Axon agreement, its term, or its yearly cost, so we cannot show the Sheriff's costs over time the way I can for SAPD. I will add them when I have the records. The same principles apply to the County as to the City.",
  ]);

  let n = 0;
  const jump = `<nav class="bor-jump" aria-label="Groups of rights">${RIGHTS.map((g) => anchorLink(ctx, "privacy", g.id, `${g.title} <span class="mono">${g.rights.length}</span>`)).join("")}</nav>`;
  const groups = () => RIGHTS.map(
    (g) => `<section class="bor-sec" id="${g.id}" aria-labelledby="${g.id}-h">
      <div class="bor-sec-h"><h3 id="${g.id}-h">${g.title}</h3><p class="bor-lede">${g.lede}</p></div>
      <ol class="bor-rows">${g.rights
        .map(
          (r) => `<li><span class="bor-n mono">${++n}</span><div class="bor-r">
            <h4>${r.k}</h4>
            <p class="bor-rule">${r.v}</p>
            <p class="bor-x"><span class="bor-xl">What this means</span>${rich(ctx, r.x)}</p>
          </div></li>`,
        )
        .join("")}</ol>
    </section>`,
  ).join("");

  const rights = () => { n = 0; return `<div class="bor bor-main">
    <div class="bor-pre">${RIGHTS_PREFACE.map((p) => `<p>${p}</p>`).join("")}</div>
    <p class="bor-intro">${RIGHTS_INTRO}</p>
    ${jump}
    ${groups()}
    <p class="bor-after"><b>School district.</b> ${RIGHTS_AFTER}</p>
    ${leadersBox(ctx)}
    <p class="note">${RIGHTS_NOTE}</p>
  </div>`; };

  return `${pageHead({
    eyebrow: "Issues",
    title: "The right to be let alone",
    lede: ESSAY_LEDE,
    meta: [`Updated ${SITE.updated}`],
  })}

${section({ id: "principles", title: PRINCIPLES_TITLE, body: principles() })}

${partHead("Part one", PART_ONE_TITLE, PART_ONE_NOTE)}

${section({ id: "natural-right", title: "Your privacy is yours", body: prose(ctx, NATURAL_RIGHT) })}

${section({ id: "pattern", title: "Where you go says who you are", note: "How plate cameras turn ordinary driving into a record of your life.", body: prose(ctx, PATTERN) })}

${section({ id: "general-warrant", title: "Watching everyone is not policing", note: "Why the Founders wrote the Fourth Amendment, and why it still applies.", body: fourth() })}

${section({ id: "constitution", title: "What the courts have said", note: "From the first wiretap case to plate cameras.", body: courts() })}

${section({ id: "voices", title: "Who else is saying this", body: prose(ctx, VOICES) })}

${section({ id: "objections", title: OBJECTIONS_TITLE, body: objections() })}

${partHead("Part two", PART_TWO_TITLE, PART_TWO_NOTE)}

${section({ id: "map", title: "Where the cameras are", body: map() })}

${section({ id: "stand", title: "Build it here, own it here", note: "My proposal for a City-owned system, kept local.", body: build() })}

${section({ id: "spending", title: "What SAPD spends, and how fast it is growing", note: "What the money buys and what SAPD pays Axon each year. Yearly figures are my arithmetic from the contracts.", body: spend() })}

${section({ id: "county", title: "Tom Green County", note: "What we know so far about the Sheriff's Office.", body: county() })}

${partHead("Part three", PART_THREE_TITLE, PART_THREE_NOTE)}

${section({ id: "rights", band: true, title: "A Technology Bill of Rights", note: "My proposal for the City, the County, and the school district: technology that helps officers without costing residents their rights.", body: rights() })}

${section({ id: "act", title: "What you can do", body: bullets(ctx, PV_TODO) })}

${moreHead()}
${section({ id: "open", title: "Questions residents ask", note: PV_QUESTIONS_NOTE, body: questions(PV_QUESTIONS), fold: true })}

${section({ id: "docs", title: "Documents and coverage", note: "The agendas, packets, minutes, court rulings, and coverage behind this page.", body: docs(PV_DOCS), fold: true })}

${nextStep(ctx, { step: "One more thing", title: "Help keep this going", text: "This site is paid for by citizens. Help us build the live dashboard: debt, budgets, votes, and alerts.", route: "proposal", label: "Support Transparency" })}`;
}
