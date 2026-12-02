import { SITE } from "../config.ts";
import {
  CONSTITUTION_INTRO,
  CONSTITUTION_NOTE,
  COURTS,
  CRITICS,
  EVIDENCE,
  FLOCK_RESPONSE,
  HOW_IT_WORKS,
  LOCAL_PLAN,
  PV_DOCS,
  PV_FACTS,
  PV_LEDE,
  PV_QUESTIONS,
  PV_QUESTIONS_NOTE,
  PV_STANCE_SHORT,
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
  SUPPORTERS,
  TECH_TIMELINE,
  TEXAS_LAW,
} from "../content/privacy.ts";
import { bullets, chip, docs, facts, ICON, keyPoints, pageHead, prose, questions, section, timeline } from "../render/components.ts";
import { anchorLink, type Ctx, ext, rich } from "../render/html.ts";
import { hbars } from "../render/charts.ts";
import { bottomLine, moreHead, nextStep } from "../render/guide.ts";
import { leadersBox } from "../render/rights.ts";

export function privacyPage(ctx: Ctx): string {
  const sides = `<div class="split">
    <div class="panel"><h3>What supporters say</h3><ul class="plain">${SUPPORTERS.map((s) => `<li>${rich(ctx, s)}</li>`).join("")}</ul></div>
    <div class="panel"><h3>What critics raise</h3><ul class="plain">${CRITICS.map((s) => `<li>${rich(ctx, s)}</li>`).join("")}</ul></div>
  </div>
  <div class="aside-box"><h3>Flock's response</h3><p>${rich(ctx, FLOCK_RESPONSE)}</p></div>
  <h3 class="sub-h">What the research says</h3>
  <div class="split">
    <div class="panel"><h3>Evidence that they help</h3><p>${rich(ctx, EVIDENCE.pro)}</p></div>
    <div class="panel"><h3>Why the evidence is unsettled</h3><p>${rich(ctx, EVIDENCE.con)}</p></div>
  </div>
  <p>${rich(ctx, EVIDENCE.ours)}</p>`;

  const stanceBar = `<div class="wrap stance-wrap"><div class="stance-bar">
    <p><strong>Our view.</strong> ${PV_STANCE_SHORT.replace(/^Our view: /, "")}</p>
    <span class="stance-links">${anchorLink(ctx, "privacy", "stand", `Where we stand ${ICON.arrow}`, "stance-go")}${anchorLink(ctx, "privacy", "rights", `Bill of Rights ${ICON.arrow}`, "stance-go")}</span>
  </div></div>`;

  const plan = `<ol class="lplan">${LOCAL_PLAN.map((x, i) => `<li><span class="lp-n mono">${i + 1}</span><h3>${x.k}</h3><p>${x.v}</p></li>`).join("")}</ol>`;

  const stance = `<div class="stance">
    ${prose(ctx, STANCE)}
    <div class="aside-box sapd"><h3>Working with SAPD</h3>${SAPD_MEETINGS.map((x) => `<p>${x}</p>`).join("")}<p class="note">The author's own account of the meetings. Spencer builds AI systems and is helping SAPD decide how to choose a local company to build this system. ${anchorLink(ctx, "about", "disclosure", "Read the disclosure")}</p></div>
    <h3 class="sub-h">How a local system would work</h3>
    ${plan}
    ${prose(ctx, STANCE_AFTER)}
  </div>`;

  let n = 0;
  const jump = `<nav class="bor-jump" aria-label="Groups of rights">${RIGHTS.map((g) => anchorLink(ctx, "privacy", g.id, `${g.title} <span class="mono">${g.rights.length}</span>`)).join("")}</nav>`;
  const groups = RIGHTS.map(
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

  const rights = `<div class="bor bor-main">
    <div class="bor-pre">${RIGHTS_PREFACE.map((p) => `<p>${p}</p>`).join("")}</div>
    <div class="aside-box sapd bor-sapd"><h3>${SAPD_CALLOUT.title}</h3>${SAPD_CALLOUT.paras.map((p) => `<p>${p}</p>`).join("")}<p class="note">${SAPD_CALLOUT.note}</p></div>
    <p class="bor-intro">${RIGHTS_INTRO}</p>
    ${jump}
    ${groups}
    <p class="bor-after"><b>School district.</b> ${RIGHTS_AFTER}</p>
    ${leadersBox(ctx)}
    <p class="note">${RIGHTS_NOTE}</p>
  </div>`;


  // Police technology spending. Per-year figures are our arithmetic from the contract totals and payment schedules.
  const usdK = (v: number) => (v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : `$${Math.round(v / 1e3)}K`);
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
  const buys = `<div class="fin-card"><h3>What the money buys</h3>
      <p>${rich(ctx, "These are subscription contracts. The yearly payment covers the equipment, the software licenses, cloud storage for video and evidence, warranties, and scheduled replacement of some gear. Under the 2026 contract that includes:")}</p>
      <ul class="plain">
        <li>Body cameras worn on officers' chests, and cameras in patrol cars</li>
        <li>Tasers</li>
        <li>Evidence.com, where video and evidence are stored for court</li>
        <li>Starting in 2027: drones that can reach a call before a patrol car, 20 pole-mounted plate readers replacing the Flock cameras, and software that drafts reports from body camera audio ${rich(ctx, "{{c:cc-packet-2026-11-17}}")}</li>
      </ul>
    </div>`;
  const spendView = `<div class="stance-bar"><p><strong>Our view.</strong> Much of this is money well spent. Body cameras protect residents and officers alike, Tasers give officers a choice short of a gun, and a drone or a camera can do work that would otherwise take an officer the City has trouble hiring. Technology can extend a police force. The question is where and how the money is spent: what the City owns and what it rents, where residents' data is kept, who can search it, and whether each long contract is weighed in the budget next to everything else. ${anchorLink(ctx, "privacy", "stand", `Where we stand ${ICON.arrow}`, "stance-go")}</p></div>`;
  const spend = `<div class="spend-stack">${spendView}${buys}
    <div class="fin-card"><h3>What SAPD pays Axon each year</h3>${axonChart}
      <p class="note">${rich(ctx, "Each contract total divided by its years of payments. Under the 2026 contract the City pays $0 in year one, then $1,019,075 a year from December 2027 through December 2033. {{c:cc-agenda-2019-10-01}} {{c:cc-packet-2020-05-19}} {{c:cc-packet-2024-08-19}} {{c:cc-packet-2026-11-17}}")}</p>
    </div>
    <div class="fin-card"><h3>Contract timeline</h3>${timeline(ctx, TECH_TIMELINE)}</div>
    <div class="fin-card"><h3>Tom Green County Sheriff's Office</h3>
      <ul class="plain">
        <li>${rich(ctx, "In the year ended Sept 30, 2025, Tom Green County paid Axon $120,997 in nine payments, recorded as equipment. The check register does not name the office that received it. {{c:tgc-checkruns-fy2025}}")}</li>
        <li>${rich(ctx, "In August 2026 the Commissioners Court voted 4 to 1 to accept part of a $127,762 state grant for a vehicle theft investigator and to strip out the money for Flock cameras. The Sheriff's Office told the court it would install the cameras from its own budget. {{c:sal-2026-08-sheriff-flock}}")}</li>
        <li>We have not yet found the County's Axon agreement, its term, or its yearly cost, so we cannot chart the Sheriff's costs over time the way we can for SAPD. We will add them when we have the records.</li>
      </ul>
    </div>
  </div>
  <p class="note">${rich(ctx, "<b>Why these costs are hard to find.</b> Police technology is approved one contract at a time, not as a line in the yearly budget, and the budget book does not name Axon or Flock. The 2024 Axon renewal was paid from a short-term tax note, Series 2024, repaid from property taxes. The 2026 contract runs eight years, longer than any single budget; Council approved it 6 to 0 on Nov 17, 2026. {{c:cc-packet-2024-08-19}} {{c:sal-2026-11-20-axon}}")}</p>`;

  const mapUrl = "https://maps.deflock.org/?lat=31.4748&lng=-100.4362&zoom=10.96";
  const map = `<figure class="ext-map">
    <div class="ext-map-frame" data-embed-src="${mapUrl}" data-embed-title="Live DeFlock map of license plate reader cameras around San Angelo">
      <img src="/assets/maps/deflock-san-angelo.webp" width="1600" height="1210" loading="lazy" decoding="async" alt="Map of San Angelo with dots marking license plate reader cameras reported to DeFlock, clustered along the main roads and highways into town">
      <button type="button" class="btn ext-map-load">Load the live map</button>
    </div>
    <figcaption>${rich(ctx, "Map: DeFlock, a crowdsourced map built from OpenStreetMap data (© OpenStreetMap contributors). Volunteers report each camera; we have not checked every location. Screenshot taken Dec 2, 2026. {{c:deflock-map}}")} The live map loads from maps.deflock.org only when you press the button. ${ext("https://deflock.org", "About DeFlock")} · ${ext(mapUrl, "Open the full map")}</figcaption>
  </figure>`;

  return `${pageHead({
    eyebrow: "Issues",
    title: "Police cameras, drones, and privacy",
    lede: PV_LEDE,
    meta: [`Updated ${SITE.updated}`],
  })}
${keyPoints(ctx, [
  { kicker: "The contract", big: "$8.8M", text: "Axon body cameras, Tasers, drones, plate cameras, and AI report software over eight years. Council approved it 6 to 0 on Nov 17, 2026.", tone: "city", cite: ["cc-packet-2026-11-17", "sal-2026-11-20-axon"], link: anchorLink(ctx, "privacy", "spending", `What it costs ${ICON.arrow}`, "key-go") },
  { kicker: "Plate cameras", big: "20 poles", text: "Axon pole cameras replace SAPD's Flock cameras, whose contract ends in February 2027. Patrol cars also read plates.", tone: "ink", cite: ["cc-packet-2026-11-17", "cc-packet-2024-08-19"], link: anchorLink(ctx, "privacy", "how", `How the system works ${ICON.arrow}`, "key-go") },
  { kicker: "City share", big: "$1.02M a year", text: "From December 2027. Grants are expected to cover another $208,065 a year but are not guaranteed.", tone: "county", cite: ["cc-packet-2026-11-17"] },
  { kicker: "Our view", big: "Own it locally", text: "We support cameras the City owns, kept off the internet, and searched only for an APB or a warrant.", tone: "saisd", link: anchorLink(ctx, "privacy", "stand", `Where we stand ${ICON.arrow}`, "key-go") },
], "The short version", "In 2025 the City bought Flock plate cameras and police drones. In 2026 it chose Axon for those and more, through 2034. Much of this technology helps officers do their jobs. We believe the City should own the plate camera system, keep the data here, and search it only for an alert or a warrant.")}

${section({ id: "map", title: "Where the cameras are", note: "Plate readers that volunteers have reported in and around San Angelo. The map includes cameras run by any agency or business, not only SAPD.", body: map })}

${section({ id: "spending", title: "What police technology costs", note: "What the money buys, what SAPD pays Axon each year, the contract timeline, and what we know so far about the Sheriff's Office. Yearly figures are our arithmetic from the contracts.", body: spend })}

${section({ id: "rights", band: true, title: "A Technology Bill of Rights", note: "Our proposal for the City, the County, and the school district: technology that helps officers without costing residents their rights.", body: rights })}

${section({ id: "act", title: "What you can do", body: bullets(ctx, PV_TODO) })}

${moreHead()}
${section({ id: "stand", fold: true, title: "Where we stand", note: "Our opinion, labeled as such: a City-owned system, kept local.", body: stance })}

${section({ id: "glance", fold: true, title: "What the City bought", note: "The 2026 Axon contract, the 2025 Flock contract, who pays, and the cameras.", body: facts(ctx, PV_FACTS) })}

${section({ id: "how", title: "How the system works", note: "What the cameras record, how long it is kept, who can search it, and how AI reports work.", body: prose(ctx, HOW_IT_WORKS), fold: true })}

${section({ id: "constitution", fold: true, title: "The law: courts and Texas", note: CONSTITUTION_NOTE, body: `${prose(ctx, CONSTITUTION_INTRO)}<h3 class="sub-h">How the courts have ruled</h3>${timeline(ctx, COURTS)}<h3 class="sub-h">What Texas law says</h3>${prose(ctx, TEXAS_LAW)}` })}

${section({ id: "sides", title: "The case for and against", note: "The arguments each side makes in the national debate over plate cameras, and what the research shows. Our own view is under Where we stand.", body: sides, fold: true })}

${section({ id: "open", title: "Questions residents ask", note: PV_QUESTIONS_NOTE, body: questions(PV_QUESTIONS), fold: true })}

${section({ id: "docs", title: "Documents and coverage", note: "The agendas, packets, minutes, court rulings, and coverage behind this page.", body: docs(PV_DOCS), fold: true })}

${nextStep(ctx, { step: "One more thing", title: "Help keep this going", text: "This site is paid for by citizens. Help us build the live dashboard: debt, budgets, votes, and alerts.", route: "proposal", label: "Support Transparency" })}`;
}
