import { Check, Code2, Layers, Workflow, type LucideIcon } from "lucide-react";

import { FEATURES } from "../../../application/constants/site-content";

const ICONS: Record<(typeof FEATURES)[number]["icon"], LucideIcon> = {
  layers: Layers,
  workflow: Workflow,
  code: Code2,
};

const ACCENTS: Record<
  (typeof FEATURES)[number]["accent"],
  { icon: string; dot: string }
> = {
  brand: { icon: "border-brand/20 bg-brand-soft text-brand", dot: "bg-brand" },
  violet: { icon: "border-violet/20 bg-violet/10 text-violet", dot: "bg-violet" },
  amber: { icon: "border-amber/20 bg-amber/10 text-amber", dot: "bg-amber" },
};

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24 border-t border-line-2 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
            One model, three stages
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            From architecture to source files, without drift.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Work through the same three stages the Codewise workspace is built around. Each
            stage has its own MCP tools and guide resource, so an agent can discover the
            model and make safe, validated changes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = ICONS[feature.icon];
            const accent = ACCENTS[feature.accent];
            return (
              <article
                key={feature.index}
                className="flex min-w-0 flex-col rounded-2xl border border-line bg-panel/80 p-5 transition hover:border-line hover:bg-panel"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`grid size-9 place-items-center rounded-xl border ${accent.icon}`}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="font-mono text-[10px] text-dim">{feature.index}</span>
                </div>

                <h3 className="mt-4 text-[16px] font-semibold text-ink">{feature.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  {feature.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-line-2 pt-4 text-[11.5px] text-ink/80">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className={`size-1.5 shrink-0 rounded-full ${accent.dot}`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-line bg-soft px-4 py-3 text-[11px] text-muted">
          {[
            "MCP endpoint on the same localhost port",
            "Agent guide at codewise://docs/guide",
            "SHA-256 source sync and template checks",
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <Check aria-hidden="true" className="size-3 text-brand" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
