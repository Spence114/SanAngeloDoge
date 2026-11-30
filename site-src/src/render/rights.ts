import { SITE } from "../config.ts";
import { LEADERS, leaderMailto, RIGHTS_TEN } from "../content/privacy.ts";
import { ICON } from "./components.ts";
import { type Ctx } from "./html.ts";
import { GI } from "./icons.ts";

const ext = (url: string, label: string, cls = "") => `<a${cls ? ` class="${cls}"` : ""} href="${url}" target="_blank" rel="noopener">${label}</a>`;

/** The ten rights that matter most, numbered. `limit` shows only the first few. */
export function tenList(limit = RIGHTS_TEN.length): string {
  return `<ol class="ten">${RIGHTS_TEN.slice(0, limit)
    .map((r, i) => `<li${i === 0 ? ' class="first"' : ""}><span class="ten-n mono">${i + 1}</span><div><b>${r.k}</b> <span>${r.v}</span></div></li>`)
    .join("")}</ol>`;
}

/** Where to take the Bill of Rights: the question to ask and who to ask. */
export function leadersBox(_ctx: Ctx): string {
  const mail = leaderMailto(`${SITE.origin}/privacy/#rights`);
  return `<div class="lead-box" id="leaders">
  <div class="lead-h"><span class="lead-ic">${GI.question}</span><div><h3>Take it to your leaders</h3><p>These rights become rules only if our leaders vote for them. Read them, then ask yours one question:</p></div></div>
  <p class="lead-q">"${LEADERS.question}"</p>
  <ol class="lead-steps">
    <li><b>Find your leaders.</b> ${ext(LEADERS.council, "City Council members by district")}, ${ext(LEADERS.commissioners, "County Commissioners by precinct")}, and the ${ext(LEADERS.schoolBoard, "San Angelo ISD board")}.</li>
    <li><b>Send them the list.</b> The button below opens an email with the ten rights already written. Add their address and your name.</li>
    <li><b>Say it in public.</b> Sign up to speak at a City Council meeting with the ${ext(LEADERS.publicComment, "public comment form")}, due by 5 p.m. the day before.</li>
  </ol>
  <div class="lead-acts"><a class="btn" href="${mail}">Email the Bill of Rights ${ICON.arrow}</a>${ext(LEADERS.council, `Find your council member ${ICON.arrow}`, "btn btn-ghost")}</div>
</div>`;
}
