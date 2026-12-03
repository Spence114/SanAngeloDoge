import { SITE } from "../config.ts";
import { GOVERNMENTS } from "../content/nav.ts";
import { ICON } from "../render/components.ts";
import { debtJump } from "../render/guide.ts";
import { anchorLink, type Ctx, href, type Route, rich } from "../render/html.ts";
import { GI, type IconName } from "../render/icons.ts";
import { tiles } from "../render/tiles.ts";
import { tenList } from "../render/rights.ts";

interface Step {
  icon: IconName;
  tone: string;
  big: string;
  text: string;
  route: Route;
  label: string;
}

const STEPS: Step[] = [
  {
    icon: "debt",
    tone: "saisd",
    big: "Our local debt more than doubled in one year.",
    text: "From $338 million to $763 million, mostly new school bonds. It will take until 2055 to pay off. {{c:brb-san-angelo,brb-tgc,brb-saisd,our-analysis}}",
    route: "debt",
    label: "See the debt",
  },
  {
    icon: "taxes",
    tone: "county",
    big: "Tax rates held or went down. Tax collections still went up.",
    text: "When property values rise, a lower rate can still bring in more money. The City and County both collect more this year. {{c:city-budget-fy2027,county-budget-fy2027}}",
    route: "taxes",
    label: "See how that works",
  },
  {
    icon: "server",
    tone: "city",
    big: "Three data centers want to build here.",
    text: "One would run on its own gas power plant with 240 engines, about ten miles from town. {{c:westline-modeling-protocol}}",
    route: "data-centers",
    label: "See the three projects",
  },
  {
    icon: "camera",
    tone: "ink",
    big: "Police are moving to a new camera system.",
    text: "In November 2026 Council approved an eight-year, $8.8 million Axon contract that includes 20 plate cameras. I believe the City should own the system and keep the data here. {{c:cc-packet-2026-11-17,sal-2026-11-20-axon}}",
    route: "privacy",
    label: "See the facts and my view",
  },
];

export function homePage(ctx: Ctx): string {
  const steps = STEPS.map(
    (s, i) => `<li class="step tone-${s.tone}">
      <span class="step-n mono">${i + 1}</span>
      <div class="step-b">
        <span class="step-ic">${GI[s.icon]}</span>
        <h3>${s.big}</h3>
        <p>${rich(ctx, s.text)}</p>
        <a class="btn" href="${href(ctx, s.route)}">${s.label} ${ICON.arrow}</a>
      </div>
    </li>`,
  ).join("");

  return `<section class="hero home-hero">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <p class="eyebrow">Independent. Paid for by citizens. San Angelo, Texas.</p>
      <h1>Local Government Transparency</h1>
      <p class="lede">Where San Angelo's public money goes, in plain words. Every number links to its source.</p>
      <div class="hero-acts">${anchorLink(ctx, "home", "start", `Start here ${ICON.arrow}`, "btn btn-lg")}</div>
      <p class="hero-meta">Updated ${SITE.updated}. Pink marks figures not yet verified.</p>
    </div>
    <div class="hero-chart">
      <p class="tc-kick">The biggest change this year</p>
      <p class="hc-head">Our local debt more than doubled in one year.</p>
      ${debtJump(ctx)}
      <a class="key-go" href="${href(ctx, "debt")}">Why it jumped ${ICON.arrow}</a>
    </div>
  </div>
</section>

<section class="start-path" id="start" aria-labelledby="start-h">
  <div class="wrap">
    <p class="keys-label">Start here</p>
    <h2 id="start-h" class="sp-h">Four things every San Angelo resident should know</h2>
    <ol class="steps">${steps}</ol>
  </div>
</section>

<section class="sec rights-home" id="rights" aria-labelledby="rights-h"><div class="wrap sec-in">
  <div class="rh-grid">
    <div class="rh-copy">
      <p class="keys-label">My proposal</p>
      <h2 id="rights-h" class="sp-h">A Technology Bill of Rights for San Angelo</h2>
      <p class="rh-lede">Technology can protect our officers and do work that is hard to hire for. It should never cost residents their rights to do it. I propose 34 rights for the City, the County, and the school district. Read them, then talk with your leaders about them.</p>
      <div class="hero-acts">${anchorLink(ctx, "privacy", "rights", `Review the Bill of Rights ${ICON.arrow}`, "btn btn-lg")}${anchorLink(ctx, "privacy", "leaders", `Discuss it with your leaders ${ICON.arrow}`, "btn btn-lg btn-ghost")}</div>
    </div>
    <div class="rh-list">
      <p class="tc-kick">Five of the 34</p>
      ${tenList(5)}
      ${anchorLink(ctx, "privacy", "rights", `See all 34 rights ${ICON.arrow}`, "key-go")}
    </div>
  </div>
</div></section>

<section class="sec band" aria-labelledby="govs-h"><div class="wrap sec-in">
  <div class="sec-h"><div class="sec-t"><h2 id="govs-h">Look up a local government</h2><p>One page each, with its key numbers, what to know, and where to find its records.</p></div></div>
  ${tiles(ctx, GOVERNMENTS.items, "t5")}
</div></section>

<section class="sec" aria-label="Get involved"><div class="wrap sec-in">
  <div class="two-cta">
    <a class="cta-card2" href="${href(ctx, "alerts")}"><span class="c2-ic">${GI.alert}</span><span><b>Get zoning alerts</b><span>Know about a zoning change near you before the vote.</span></span>${ICON.arrow}</a>
    <a class="cta-card2 give" href="${href(ctx, "proposal")}"><span class="c2-ic">${GI.heart}</span><span><b>Support Transparency</b><span>Help pay to build the live dashboard. Any amount helps.</span></span>${ICON.arrow}</a>
  </div>
</div></section>`;
}
