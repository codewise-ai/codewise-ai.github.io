import { ArrowRight, BookOpen, Github } from "lucide-react";

import { REPOSITORY_URL } from "@/modules/shared/application/constants/site-links";
import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

export function FinalCtaSection() {
  return (
    <section className="border-t border-line-2 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/80 px-6 py-12 text-center sm:px-10">
          <div
            aria-hidden="true"
            className="cw-grid pointer-events-none absolute inset-0 -z-10 opacity-70"
          />
          <Eyebrow>Get started</Eyebrow>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Bring your architecture to your agent.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-muted">
            Install the CLI, connect over MCP and make your next agent task verifiable.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/#get-started"
              className="btn btn-primary h-10 rounded-lg px-4 text-[12px] font-semibold text-brand-ink shadow-none"
            >
              Get started
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </a>
            <a
              href={`${REPOSITORY_URL}#readme`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-canvas-2 px-4 text-[12px] font-medium text-ink transition hover:bg-panel-2"
            >
              <BookOpen aria-hidden="true" className="size-3.5" />
              Documentation
            </a>
            <a
              href={REPOSITORY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-canvas-2 px-4 text-[12px] font-medium text-ink transition hover:bg-panel-2"
            >
              <Github aria-hidden="true" className="size-3.5" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
