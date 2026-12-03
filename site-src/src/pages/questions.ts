import { SITE } from "../config.ts";
import { GOV_PAGES, type GovPage } from "../content/governments.ts";
import { QUESTIONS } from "../content/questions.ts";
import { keyPoints, pageHead } from "../render/components.ts";
import { type Ctx, href } from "../render/html.ts";
import { questionCard } from "./government.ts";

export function questionsPage(ctx: Ctx): string {
  const govs = Object.values(GOV_PAGES) as GovPage[];
  const count = (s: string) => QUESTIONS.filter((q) => q.status === s).length;
  const filters = `<div class="qf" role="toolbar" aria-label="Filter questions by government">
    <button type="button" class="qf-b" aria-pressed="true" data-qf="all">All <span class="mono">${QUESTIONS.length}</span></button>
    ${govs
      .map((g) => {
        const n = QUESTIONS.filter((q) => q.gov.includes(g.id)).length;
        return n ? `<button type="button" class="qf-b tone-${g.tone}" aria-pressed="false" data-qf="${g.id}"><i class="dot"></i>${g.short} <span class="mono">${n}</span></button>` : "";
      })
      .join("")}
  </div>`;

  return `${pageHead({
    eyebrow: "Questions",
    title: "Questions I am looking into",
    lede: "A few things the public record does not spell out yet. For each one, here is what the record shows and which office can answer. I will ask, and share what I learn.",
    meta: [`Updated ${SITE.updated}`],
  })}

${keyPoints(ctx, [
  { kicker: "Open", big: String(QUESTIONS.length), text: "Questions on the list.", tone: "ink" },
  { kicker: "Answered", big: String(count("Answered") + count("Resolved")), text: "Answers received so far, shared in full.", tone: "saisd" },
  { kicker: "How it works", big: "Ask, then share", text: "Each question goes to the office named, with time to reply.", tone: "city" },
], "Where it stands")}

<section class="sec"><div class="wrap sec-in">
  ${filters}
  <div class="qgrid" data-qgrid>${QUESTIONS.map((q) => `<div class="qwrap" data-gov="${q.gov.join(" ")}">${questionCard(ctx, q)}</div>`).join("")}</div>
  <p class="note">Know the answer, or have a record that settles one? Use the <a href="${href(ctx, "tips")}">tip line</a>.</p>
</div></section>`;
}
