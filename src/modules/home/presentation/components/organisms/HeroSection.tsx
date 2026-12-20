import { ArrowRight, Check, Github, Sparkles } from "lucide-react";

import { HERO_CHECKS, REPOSITORY_URL } from "../../../application/constants/site-content";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 sm:pt-20">
      <div aria-hidden="true" className="cw-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 size-[460px] rounded-full bg-violet/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-brand">
            <Sparkles aria-hidden="true" className="size-3" />
            Architecture-aware coding workspace
          </div>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[56px]">
            Keep your code
            <br />
            <span className="text-brand">aligned with architecture.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            Codewise defines the software architecture and system design as a live model, then
            gives coding agents the contracts, guardrails and documentation they need over MCP
            — so every source file stays on the map.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#get-started"
              className="btn btn-primary h-10 rounded-lg px-4 text-[12px] font-semibold text-brand-ink shadow-none"
            >
              Get started
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </a>
            <a
              href={REPOSITORY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-panel/70 px-4 text-[12px] font-medium text-ink transition hover:bg-panel-2"
            >
              <Github aria-hidden="true" className="size-3.5" />
              View on GitHub
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-muted">
            {HERO_CHECKS.map((check) => (
              <li key={check} className="inline-flex items-center gap-1.5">
                <Check aria-hidden="true" className="size-3 text-brand" />
                {check}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-0">
          <div
            aria-hidden="true"
            className="absolute -inset-5 -z-10 rounded-[32px] bg-brand/10 blur-2xl"
          />

          <div className="rounded-2xl border border-line bg-panel/90 p-2 shadow-[var(--cw-shadow)] backdrop-blur">
            <div className="flex items-center justify-between border-b border-line-2 px-3 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2 rounded-full bg-danger/80" />
                <span className="size-2 rounded-full bg-amber/80" />
                <span className="size-2 rounded-full bg-brand/80" />
              </div>
              <span className="font-mono text-[9.5px] text-dim">workspace / architecture</span>
            </div>

            <div className="space-y-3 p-3.5">
              <div className="flex items-center justify-between rounded-xl border border-line-2 bg-canvas-2/70 px-3 py-2.5">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-dim">
                    Architecture
                  </p>
                  <p className="mt-0.5 font-mono text-[12px] text-ink">shop</p>
                </div>
                <span className="rounded-md border border-line bg-panel px-2 py-0.5 font-mono text-[9.5px] text-muted">
                  v0.1
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <ModelCard
                  label="Layers"
                  tone="brand"
                  items={[
                    { name: "domain", meta: "2 types" },
                    { name: "application", meta: "2 types" },
                  ]}
                />
                <ModelCard
                  label="Component types"
                  tone="violet"
                  items={[
                    { name: "entity", meta: "requires template" },
                    { name: "service", meta: "free-form" },
                  ]}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line-2 bg-canvas-2/70 px-3 py-2.5">
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-dim">
                  Capability
                </span>
                <span className="rounded-md border border-line bg-panel px-2 py-0.5 font-mono text-[10px] text-ink">
                  crud
                </span>
                <span className="text-dim" aria-hidden="true">
                  →
                </span>
                <span className="rounded-md border border-brand/25 bg-brand-soft px-2 py-0.5 font-mono text-[10px] text-brand">
                  slot: entity-slot
                </span>
              </div>

              <div className="rounded-xl border border-line-2 bg-canvas-2/90 px-3 py-3 font-mono text-[10.5px] leading-relaxed">
                <p className="text-muted">
                  <span className="text-brand">$</span> codewise run ./my-app
                </p>
                <p className="mt-1 text-ink/80">
                  <span className="text-brand">✓</span> model loaded
                  <span className="mx-2 text-dim">·</span>
                  <span className="text-brand">✓</span> MCP ready
                </p>
                <p className="mt-0.5 text-dim">http://localhost:43127/mcp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModelCard({
  label,
  tone,
  items,
}: {
  label: string;
  tone: "brand" | "violet";
  items: Array<{ name: string; meta: string }>;
}) {
  return (
    <div className="rounded-xl border border-line-2 bg-canvas-2/70 p-3">
      <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-dim">{label}</p>
      <div className="mt-2 space-y-1.5">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 rounded-lg border border-line-2 bg-panel/70 px-2 py-1.5"
          >
            <span className="truncate font-mono text-[10.5px] text-ink">{item.name}</span>
            <span
              className={
                tone === "brand"
                  ? "rounded border border-brand/20 bg-brand-soft px-1.5 py-0.5 text-[8.5px] text-brand"
                  : "rounded border border-violet/20 bg-violet/10 px-1.5 py-0.5 text-[8.5px] text-violet"
              }
            >
              {item.meta}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
