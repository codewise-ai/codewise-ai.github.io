import { ShieldCheck, X } from "lucide-react";

import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

import { ArtifactCard } from "../ui/ArtifactCard";

const COVERAGE_STATUSES: Array<{
  label: string;
  tone: "brand" | "amber" | "violet" | "dim";
  description: string;
}> = [
  {
    label: "controlled",
    tone: "brand",
    description: "A component registers the file and the SHA-256 hash matches.",
  },
  {
    label: "drifted",
    tone: "amber",
    description: "Registered, but the file changed outside Codewise after it was recorded.",
  },
  {
    label: "unverified",
    tone: "dim",
    description: "Registered, but no source hash has been stored yet.",
  },
  {
    label: "unregistered",
    tone: "violet",
    description: "Expected by a component type template, but no component registers it.",
  },
  {
    label: "outside the model",
    tone: "dim",
    description: "Not expected by any type — listed anyway so nothing stays hidden.",
  },
];

const STATUS_PILL: Record<string, string> = {
  brand: "border-brand/25 bg-brand-soft text-brand",
  amber: "border-amber/25 bg-amber/10 text-amber",
  violet: "border-violet/25 bg-violet/10 text-violet",
  dim: "border-line bg-soft text-dim",
};

export function GuardrailsSection() {
  return (
    <section id="guardrails" className="scroll-mt-24 border-t border-line-2 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <Eyebrow tone="amber">Guardrails</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            See drift the moment it happens. Block it before it merges.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            Codewise does not try to control the agent. It checks what the agent produced —
            deterministically. No model call, no token cost, no flaky review.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div className="min-w-0">
            <div className="rounded-2xl border border-line bg-panel/70 p-5">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-dim">
                Coverage
              </p>
              <p className="mt-2 font-mono text-[10.5px] leading-relaxed text-ink/80">
                expected = files matched by component-type templates − ignore rules
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">
                Coverage is derived on demand from the architecture model, the ignore policy
                and the files on disk. Nothing is persisted.
              </p>
            </div>

            <div className="mt-4 space-y-2">
              {COVERAGE_STATUSES.map((status) => (
                <div
                  key={status.label}
                  className="flex items-start gap-3 rounded-xl border border-line-2 bg-panel/50 px-4 py-3"
                >
                  <span
                    className={`mt-0.5 w-[104px] shrink-0 rounded-md border px-1.5 py-0.5 text-center font-mono text-[9.5px] ${STATUS_PILL[status.tone]}`}
                  >
                    {status.label}
                  </span>
                  <p className="min-w-0 text-[12px] leading-relaxed text-muted">
                    {status.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <ArtifactCard title="pull request #42 / checks">
              <div className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-danger/25 bg-danger/10 px-3 py-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] text-ink">
                    <X aria-hidden="true" className="size-3.5 text-danger" />
                    codewise / verify
                  </span>
                  <span className="font-mono text-[9.5px] text-danger">
                    failed · 1 drifted · 1 unregistered
                  </span>
                </div>

                <div className="mt-3 rounded-lg border border-line-2 bg-canvas-2/70 p-3 font-mono text-[10px] leading-[1.8]">
                  <p className="text-muted">Codewise architecture check failed</p>
                  <p className="mt-1.5 text-amber">
                    ⚠ application/ordering/OrderService.ts — drifted
                  </p>
                  <p className="pl-[1.15rem] text-dim">
                    registered hash differs from current content
                  </p>
                  <p className="mt-1 text-violet">
                    ✗ infrastructure/EmailSender.ts — unregistered
                  </p>
                  <p className="pl-[1.15rem] text-dim">
                    expected by component type &quot;service&quot;
                  </p>

                  <div className="my-2 h-px bg-line-2" />

                  <p className="text-muted">
                    18 controlled · 1 drifted · 1 unregistered · 3 outside the model
                  </p>
                  <p className="mt-1 text-dim">
                    Register the change with your agent, or revert it. Re-run: codewise verify
                  </p>
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-muted">
                  The same check runs locally and in CI. Your team decides whether drift warns
                  or blocks the merge.
                </p>
              </div>
            </ArtifactCard>

            <div className="mt-4 flex items-start gap-3 rounded-xl border border-brand/20 bg-brand-soft/60 px-4 py-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
              <p className="text-[12px] leading-relaxed text-ink/85">
                Codewise never writes or edits source files — it records what was agreed and
                reports what changed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
