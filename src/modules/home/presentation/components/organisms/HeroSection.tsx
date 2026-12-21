import { AlertTriangle, ArrowRight } from "lucide-react";

import { WindowDots } from "@/modules/shared/presentation/components/ui/WindowDots";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pt-20">
      <div
        aria-hidden="true"
        className="cw-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 size-[460px] rounded-full bg-violet/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-[10.5px] font-semibold tracking-wide text-brand">
            <span className="size-1.5 rounded-full bg-brand" />
            Accelerate with AI. Stay in control of your engineering.
          </span>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[54px]">
            Keep AI-written code
            <br />
            <span className="text-brand">on your architecture.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            Codewise turns your architecture into an explicit, local model your coding agent
            reads over MCP. Every file it writes is validated against that model — and drift
            is caught before review.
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
              href="/how-it-works"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-panel/70 px-4 text-[12px] font-medium text-ink transition hover:bg-panel-2"
            >
              How it works
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative min-w-0">
      <div
        aria-hidden="true"
        className="absolute -inset-5 -z-10 rounded-[32px] bg-brand/10 blur-2xl"
      />

      <div className="rounded-2xl border border-line bg-panel/90 p-2 shadow-[var(--cw-shadow)] backdrop-blur">
        <div className="flex items-center justify-between border-b border-line-2 px-3 py-2">
          <WindowDots />
          <span className="font-mono text-[9.5px] text-dim">shop / ordering</span>
        </div>

        <div className="space-y-3 p-3.5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-line-2 bg-canvas-2/70 px-3 py-2.5">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-dim">
                Architecture
              </p>
              <p className="mt-0.5 font-mono text-[12px] text-ink">shop</p>
            </div>
            <div className="flex flex-wrap justify-end gap-1.5">
              {["domain", "application", "infra"].map((layer) => (
                <span
                  key={layer}
                  className="rounded-md border border-line bg-panel px-2 py-0.5 font-mono text-[9.5px] text-muted"
                >
                  {layer}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line-2 bg-canvas-2/90 px-3.5 py-3 font-mono text-[10.5px] leading-[1.8]">
            <p>
              <span className="text-brand">$</span>{" "}
              <span className="text-ink">codewise run ./shop</span>
            </p>
            <p className="text-muted">
              <span className="text-brand">✓</span> model loaded
              <span className="mx-2 text-dim">·</span>
              <span className="text-brand">✓</span> MCP ready
              <span className="mx-2 text-dim">·</span>
              localhost:43127
            </p>

            <div className="my-2 h-px bg-line-2" />

            <p className="text-violet">agent → write_component order-service</p>
            <p className="text-ink/80">
              <span className="text-brand">✓</span> path matches template{" "}
              <span className="text-dim">application/ordering/OrderService.ts</span>
            </p>
            <p className="text-ink/80">
              <span className="text-brand">✓</span> content matches template{" "}
              <span className="text-dim">· hash recorded</span>
            </p>

            <div className="my-2 h-px bg-line-2" />

            <p className="text-amber">
              <AlertTriangle aria-hidden="true" className="mr-1 inline size-3 align-[-2px]" />
              drift: InventoryService.ts changed outside Codewise
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <StatTile label="Controlled" value="18" tone="brand" />
            <StatTile label="Drifted" value="1" tone="amber" />
            <StatTile label="Unregistered" value="1" tone="violet" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "brand" | "amber" | "violet";
}) {
  const tones = {
    brand: "text-brand",
    amber: "text-amber",
    violet: "text-violet",
  } as const;

  return (
    <div className="rounded-xl border border-line-2 bg-canvas-2/70 px-3 py-2">
      <p className={`font-mono text-[15px] font-semibold ${tones[tone]}`}>{value}</p>
      <p className="mt-0.5 text-[9.5px] uppercase tracking-[0.12em] text-dim">{label}</p>
    </div>
  );
}
