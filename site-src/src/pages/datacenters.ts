import { SITE } from "../config.ts";
import {
  ASK_ANY_PROPOSAL,
  BAD_SIGNS,
  FOURTH_COMPANY,
  GOOD_SIGNS,
  PROJECT_PAGES,
  PROJECTS,
  type ProjectId,
  SCORECARD,
  SIGNS_NOTE,
  TIMELINE_2026,
  TYPES_NOTE,
  TYPES_TABLE,
  WHAT_IT_IS,
  WHO_DECIDES,
} from "../content/datacenters.ts";
import {
  bullets,
  chip,
  docs,
  facts,
  ICON,
  keyPoints,
  pageHead,
  prose,
  questions,
  section,
  table,
  timeline,
} from "../render/components.ts";
import { anchorLink, type Ctx, cite, href, rich } from "../render/html.ts";
import { byTopic } from "../content/reports.ts";
import { reportsFor } from "./reports.ts";
import { bottomLine, moreHead, nextStep } from "../render/guide.ts";

function projectCards(ctx: Ctx): string {
  // Cards are not links as a whole: they hold citation links, and anchors cannot nest.
  return `<div class="projects">${PROJECTS.map(
    (p) => `<article class="proj">
    <div class="proj-h"><h3><a href="${href(ctx, p.id)}">${p.name}</a></h3><p>${p.where}${cite(ctx, ...p.whereCite)}</p></div>
    <dl>
      ${p.rows.map((r) => `<div><dt>${r.k}</dt><dd>${r.unv ? `<span class="unv">${r.v}</span>` : r.v}${cite(ctx, ...r.cite)}</dd></div>`).join("")}
      <div><dt>Status</dt><dd>${chip(p.status, "hold")}${cite(ctx, ...p.statusCite)}</dd></div>
    </dl>
    <a class="go" href="${href(ctx, p.id)}">Project page ${ICON.arrow}</a>
  </article>`,
  ).join("")}</div>`;
}

export function dataCentersPage(ctx: Ctx): string {
  const signs = `<div class="split">
    <div class="panel good"><h3>Signs it can work</h3><ul class="checks">${GOOD_SIGNS.map((s) => `<li>${ICON.check}<span>${s}</span></li>`).join("")}</ul></div>
    <div class="panel bad"><h3>Signs it will cost us</h3><ul class="checks">${BAD_SIGNS.map((s) => `<li>${ICON.dash}<span>${s}</span></li>`).join("")}</ul></div>
  </div>`;

  return `${pageHead({
    eyebrow: "Issues",
    title: "Data centers in Tom Green County",
    lede: "Three companies want to build data center campuses around San Angelo.",
    meta: [`Updated ${SITE.updated}`],
  })}

${keyPoints(ctx, [
  { kicker: "Beacon", big: "2,409 MW", text: "Beacon would run on its own gas power plant with 240 engines, southwest of town.", tone: "county", cite: ["westline-modeling-protocol"], link: `<a class="key-go" href="${href(ctx, "beacon")}">The Beacon page ${ICON.arrow}</a>` },
  { kicker: "City rules", big: "1 of 3", text: "Only Skybox is inside city limits, where City zoning, noise, and water rules apply.", tone: "city", cite: ["city-dc-page"] },
  { kicker: "Who decides", big: "Mostly Austin", text: "On county land, state agencies make most of the decisions, not local officials.", tone: "saisd", link: anchorLink(ctx, "data-centers", "who", `Who decides what ${ICON.arrow}`, "key-go") },
], "The short version", "Two of the three would draw power from the grid. The third, Beacon, would burn natural gas in its own power plant. Only one is inside city limits, so for the other two, state agencies make most of the decisions, not local voters.")}

${section({
  id: "where",
  title: "The three projects",
  note: "Two would plug into the AEP Red Creek substation northeast of town. The third would build its own gas-fired power plant southwest of town.",
  body: projectCards(ctx) + `<p class="note">${rich(ctx, FOURTH_COMPANY)}</p>`,
})}

${moreHead()}

${section({
  id: "what",
  fold: true,
  note: "A plain explanation, and how AI data centers differ from older ones.",
  title: "What a data center is",
  body: prose(ctx, WHAT_IT_IS) + table(ctx, TYPES_TABLE, "Traditional and AI data centers compared") + `<p class="note">${TYPES_NOTE}</p>`,
})}

${section({
  id: "tests",
  title: "When a data center helps a community, and when it costs one",
  note: "The same building can be either. The terms decide which.",
  body: signs + `<p class="note">${rich(ctx, SIGNS_NOTE)}</p>`,
  fold: true,
})}

${section({
  id: "scorecard",
  title: "The three projects against those tests",
  note: "From public records and the companies' own statements. Pink cells come from company statements not yet confirmed in a filing or agreement.",
  body: table(ctx, SCORECARD, "Scorecard for the three projects"),
  fold: true,
})}

${section({
  id: "who",
  title: "Who decides what",
  note: "Inside city limits, the City Council has real tools. On county land, most of the decisions are in Austin.",
  body: table(ctx, WHO_DECIDES, "Who decides each question"),
  fold: true,
})}

${section({ id: "timeline", title: "2026 timeline", note: "Local and state actions that shape all three projects.", body: timeline(ctx, TIMELINE_2026), fold: true })}

${section({
  id: "ask",
  title: "Questions to bring to any data center proposal",
  note: "Use these at City Council, Commissioners Court, or a community meeting.",
  body: `<ol class="asklist">${ASK_ANY_PROPOSAL.map((q) => `<li>${q}</li>`).join("")}</ol>`,
  fold: true,
})}

${reportsFor(ctx, byTopic("data-centers"))}

${nextStep(ctx, { step: "Up next", title: "The police cameras", text: "Why it matters, what the City bought, and what I propose.", route: "privacy", label: "Next: Police cameras" })}`;
}

export function projectPage(ctx: Ctx, id: ProjectId): string {
  const p = PROJECT_PAGES[id];
  const back = `<nav class="crumbs" aria-label="Breadcrumb"><a href="${href(ctx, "data-centers")}">Data centers</a><span aria-hidden="true">/</span><span>${p.title}</span></nav>`;
  const switcher = `<nav class="switch wrap" aria-label="Data center projects">${PROJECTS.map(
    (x) => `<a href="${href(ctx, x.id)}"${x.id === id ? ' aria-current="page"' : ""}>${x.name}</a>`,
  ).join("")}</nav>`;

  let extra = "";
  if (p.extra) {
    const body = (p.extra.facts ? facts(ctx, p.extra.facts) : "") + (p.extra.table ? table(ctx, p.extra.table, p.extra.title) : "") + (p.extra.tableNote ? `<p class="note">${rich(ctx, p.extra.tableNote)}</p>` : "");
    extra = section({ id: "more", title: p.extra.title, note: p.extra.note ? rich(ctx, p.extra.note) : undefined, body, band: true });
  }

  const more = (p.more ?? [])
    .map((m) => {
      const body = m.parts
        .map(
          (x) =>
            (x.h ? `<h3 class="part-h">${x.h}</h3>` : "") +
            (x.p ? `<p>${rich(ctx, x.p)}</p>` : "") +
            (x.table ? table(ctx, x.table, m.title) : "") +
            (x.tableNote ? `<p class="note">${rich(ctx, x.tableNote)}</p>` : "") +
            (x.facts ? facts(ctx, x.facts) : "") +
            (x.bullets ? bullets(ctx, x.bullets) : ""),
        )
        .join("");
      return section({ id: m.id, title: m.title, note: m.note ? rich(ctx, m.note) : undefined, body: `<div class="parts">${body}</div>`, band: m.band, fold: m.fold });
    })
    .join("\n\n");

  return `${pageHead({
    eyebrow: p.eyebrow,
    title: p.title,
    lede: p.lede,
    meta: [`Updated ${SITE.updated}`, ...p.chips.map((c) => chip(c, "hold"))],
    back,
  })}
${switcher}

${reportsFor(ctx, byTopic(id), "Our reports on this project")}

${section({ id: "glance", title: "At a glance", note: p.factsNote, body: facts(ctx, p.facts) })}

${extra}

${more}

${section({ id: "history", title: "How we got here", note: "The timeline, step by step.", body: timeline(ctx, p.timeline), fold: true })}

${section({ id: "open", title: "Open questions", note: "What the public record does not answer yet.", body: questions(p.questions), fold: true })}

${section({ id: "act", title: "What you can do", note: p.doNote, body: bullets(ctx, p.todo) + (p.todoNote ? `<p class="note">${p.todoNote}</p>` : "") })}

${section({ id: "docs", title: "Documents", note: "Filings, agendas, and coverage behind this page.", body: docs(p.docs), fold: true })}`;
}
