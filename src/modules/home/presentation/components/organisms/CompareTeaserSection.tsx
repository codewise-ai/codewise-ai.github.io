import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

export function CompareTeaserSection() {
  return (
    <section className="pb-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-2xl border border-line bg-panel/70 p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <Eyebrow tone="violet">Not another rules file</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
              A rules file is a note to the agent. Codewise is a contract — with a receipt.
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              Free-text instructions can be skimmed, forgotten or bent. Codewise keeps
              decisions in a typed model, serves them over MCP and deterministically checks
              what was actually written.
            </p>
          </div>
          <a
            href="/how-it-works#compare"
            className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg border border-line bg-canvas-2 px-4 py-2.5 text-[12px] font-medium text-ink transition hover:bg-panel-2 lg:mt-0"
          >
            See the comparison
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
