import { SITE } from "../config.ts";
import { pageHead } from "../render/components.ts";
import { type Ctx, href } from "../render/html.ts";

export function questionsPage(ctx: Ctx): string {
  return `${pageHead({
    eyebrow: "Questions",
    title: "Questions I am looking into",
    lede: "When the public record does not answer something, I ask the office that can answer it directly first and give it time to reply. If a question stays open, it may appear here, with what the record shows and the office's answer as given.",
    meta: [`Updated ${SITE.updated}`],
  })}

<section class="sec"><div class="wrap sec-in">
  <p class="note">No questions are posted right now. Know something I should look into? Use the <a href="${href(ctx, "tips")}">tip line</a>.</p>
</div></section>`;
}
