import {
  Compass,
  Layers,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

type Tone = "brand" | "violet" | "amber";

const OUTCOMES: Array<{
  index: string;
  icon: LucideIcon;
  tone: Tone;
  title: string;
  description: string;
  points: string[];
}> = [
  {
    index: "01",
    icon: Compass,
    tone: "brand",
    title: "Ownership",
    description:
      "Architecture decisions stay explicit in a versioned model — not buried in prompts, chat history or one person's memory.",
    points: ["Reviewable, versioned decisions", "Specifications beside every model item"],
  },
  {
    index: "02",
    icon: Layers,
    tone: "violet",
    title: "Consistency",
    description:
      "Agents implement inside your layers, boundaries and component types — whichever agent or model you use.",
    points: ["Reusable templates and typed placeholders", "One contract for every agent and every task"],
  },
  {
    index: "03",
    icon: ShieldCheck,
    tone: "amber",
    title: "Confidence",
    description:
      "Every agent-written file is validated and hashed. When something changes outside the contract, you see it — and CI can block it.",
    points: ["Source hash and template checks", "Coverage and drift reports", "Pull request gate in CI"],
  },
];

const TONE_CLASSES: Record<Tone, { icon: string; dot: string }> = {
  brand: { icon: "border-brand/20 bg-brand-soft text-brand", dot: "bg-brand" },
  violet: { icon: "border-violet/20 bg-violet/10 text-violet", dot: "bg-violet" },
  amber: { icon: "border-amber/20 bg-amber/10 text-amber", dot: "bg-amber" },
};

export function OutcomesSection() {
  return (
    <section className="border-t border-line-2 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <Eyebrow tone="violet">What you keep</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Ownership. Consistency. Confidence.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Three things every engineering team expects from its code — kept, even when an
            agent writes most of it.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {OUTCOMES.map((outcome) => {
            const Icon = outcome.icon;
            const tone = TONE_CLASSES[outcome.tone];
            return (
              <article
                key={outcome.index}
                className="flex min-w-0 flex-col rounded-2xl border border-line bg-panel/80 p-5 transition hover:bg-panel"
              >
                <div className="flex items-center justify-between">
                  <span className={`grid size-9 place-items-center rounded-xl border ${tone.icon}`}>
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="font-mono text-[10px] text-dim">{outcome.index}</span>
                </div>

                <h3 className="mt-4 text-[16px] font-semibold text-ink">{outcome.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  {outcome.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-line-2 pt-4 text-[11.5px] text-ink/80">
                  {outcome.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className={`size-1.5 shrink-0 rounded-full ${tone.dot}`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
