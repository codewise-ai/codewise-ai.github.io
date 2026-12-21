import {
  Blocks,
  Compass,
  FileCheck2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";
import { WindowDots } from "@/modules/shared/presentation/components/ui/WindowDots";

const ANSWER_POINTS: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Blocks,
    title: "One model, three stages",
    description:
      "Architecture design, system design and development share a single versioned model.",
  },
  {
    icon: FileCheck2,
    title: "Contracts, not suggestions",
    description:
      "Path and content templates, typed placeholders and capability slots make expectations explicit.",
  },
  {
    icon: ShieldCheck,
    title: "Proof, not promises",
    description:
      "Source hashes, coverage statuses and drift detection show exactly where every file stands.",
  },
  {
    icon: Compass,
    title: "Your code stays yours",
    description:
      "Codewise never writes or edits source files. Your agent writes; Codewise verifies and records.",
  },
];

type FileStatus = "controlled" | "drifted" | "unregistered" | "outside";

const COVERAGE_ROWS: Array<{ file: string; status: FileStatus }> = [
  { file: "domain/ordering/Order.ts", status: "controlled" },
  { file: "application/ordering/CancelOrderHandler.ts", status: "controlled" },
  { file: "application/ordering/OrderService.ts", status: "drifted" },
  { file: "infrastructure/EmailSender.ts", status: "unregistered" },
  { file: "README.md", status: "outside" },
];

const STATUS_BADGE: Record<FileStatus, { label: string; className: string }> = {
  controlled: {
    label: "controlled",
    className: "border-brand/25 bg-brand-soft text-brand",
  },
  drifted: {
    label: "drifted",
    className: "border-amber/25 bg-amber/10 text-amber",
  },
  unregistered: {
    label: "unregistered",
    className: "border-violet/25 bg-violet/10 text-violet",
  },
  outside: {
    label: "outside model",
    className: "border-line bg-soft text-dim",
  },
};

export function AnswerSection() {
  return (
    <section className="border-t border-line-2 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <Eyebrow>The answer</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Make your architecture explicit — then let Codewise check the work.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            Codewise is a local architecture model and MCP service. You capture your
            engineering decisions as modules, layers, boundaries, component types and
            templates. Your agent reads them over MCP and writes the code. Codewise
            validates every file against the contract — and keeps the record.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="min-w-0 space-y-3">
            {ANSWER_POINTS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-line bg-panel/70 p-4"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand-soft text-brand">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[13.5px] font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <CoverageCard />
        </div>
      </div>
    </section>
  );
}

function CoverageCard() {
  return (
    <div className="min-w-0 rounded-2xl border border-line bg-panel/90 p-2 shadow-[var(--cw-shadow)]">
      <div className="flex items-center justify-between border-b border-line-2 px-3 py-2">
        <WindowDots />
        <span className="font-mono text-[9.5px] text-dim">source files / coverage</span>
      </div>

      <div className="p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[12px] font-semibold text-ink">Source files</p>
          <span className="rounded-md border border-line bg-canvas-2 px-2 py-0.5 font-mono text-[9.5px] text-muted">
            derived, never persisted
          </span>
        </div>

        <div className="mt-3 space-y-1.5">
          {COVERAGE_ROWS.map((row) => {
            const badge = STATUS_BADGE[row.status];
            return (
              <div
                key={row.file}
                className="flex items-center justify-between gap-3 rounded-lg border border-line-2 bg-canvas-2/70 px-2.5 py-2"
              >
                <span className="truncate font-mono text-[10.5px] text-ink/85">{row.file}</span>
                <span
                  className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[9px] ${badge.className}`}
                >
                  {badge.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-line-2 bg-soft px-3 py-2 font-mono text-[9.5px] text-muted">
          <span>expected = files matched by component-type templates − ignore rules</span>
        </div>
      </div>
    </div>
  );
}
