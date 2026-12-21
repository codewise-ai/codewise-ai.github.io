import {
  ArrowRight,
  Blocks,
  BookOpen,
  Compass,
  FileCheck2,
  GitPullRequest,
  Terminal,
  type LucideIcon,
} from "lucide-react";

import { REPOSITORY_URL } from "@/modules/shared/application/constants/site-links";
import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

import { TONE_CLASSES, type Tone } from "../ui/tone";

const PIPELINE: Array<{
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tone: Tone;
}> = [
  { step: "01", title: "Define", description: "Architecture, boundaries, templates", icon: Compass, tone: "brand" },
  { step: "02", title: "Model", description: "Modules, components, capabilities", icon: Blocks, tone: "violet" },
  { step: "03", title: "Build", description: "Your agent writes code over MCP", icon: Terminal, tone: "brand" },
  { step: "04", title: "Validate", description: "Path, template, values, SHA-256", icon: FileCheck2, tone: "amber" },
  { step: "05", title: "Gate", description: "Coverage and drift block the PR", icon: GitPullRequest, tone: "violet" },
];

export function IntroSection() {
  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pt-20">
      <div
        aria-hidden="true"
        className="cw-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 -z-10 size-[420px] rounded-full bg-brand/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <Eyebrow>How it works</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            One model. Three stages.
            <br />
            <span className="text-brand">Every file checked.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            Codewise turns your architecture into an explicit, local model. Your coding
            agent reads it over MCP, builds inside its contracts, and every file it writes
            is validated, hashed and tracked for drift.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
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
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-panel/70 px-4 text-[12px] font-medium text-ink transition hover:bg-panel-2"
            >
              <BookOpen aria-hidden="true" className="size-3.5" />
              Read the docs
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PIPELINE.map((item) => {
            const Icon = item.icon;
            const tone = TONE_CLASSES[item.tone];
            return (
              <div
                key={item.step}
                className="min-w-0 rounded-2xl border border-line bg-panel/80 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className={`grid size-8 place-items-center rounded-lg border ${tone.icon}`}>
                    <Icon aria-hidden="true" className="size-3.5" />
                  </span>
                  <span className="font-mono text-[10px] text-dim">{item.step}</span>
                </div>
                <p className="mt-3 text-[13px] font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
