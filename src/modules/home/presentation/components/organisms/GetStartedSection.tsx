import type { ReactNode } from "react";
import { BookOpen, ExternalLink, Terminal } from "lucide-react";

import { CodePanel } from "@/modules/shared/presentation/components/ui/CodePanel";
import { RELEASES_URL, REPOSITORY_URL } from "@/modules/shared/application/constants/site-links";

import { RUN_ITEMS } from "../../../application/constants/site-content";
import { InstallGuide } from "./InstallGuide";

const STEPS = [
  {
    number: "1",
    title: "Install the CLI",
    description:
      "Pick your platform. The installer downloads the release, verifies its SHA-256 and puts codewise on your PATH.",
  },
  {
    number: "2",
    title: "Open your project",
    description:
      "Run Codewise in any project directory. The workspace is initialized on first run, the UI opens locally and the MCP endpoint is ready.",
  },
  {
    number: "3",
    title: "Connect your agent",
    description:
      "Point your MCP client at the endpoint, then paste the Agent instruction from the UI. The agent reads codewise://docs/guide before editing code.",
  },
] as const;

export function GetStartedSection() {
  return (
    <section id="get-started" className="scroll-mt-24 border-t border-line-2 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
            Get started
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Three steps to an architecture-aware agent.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Codewise is local-first and works with any MCP client. You do not need to
            initialize a workspace manually — the first run creates a sensible default.
          </p>

          <ol className="mt-8 space-y-5">
            {STEPS.map((step) => (
              <li key={step.number} className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-brand/25 bg-brand-soft font-mono text-[11px] font-semibold text-brand">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-[13.5px] font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap gap-4 text-[11px] text-muted">
            <a
              href={REPOSITORY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-ink"
            >
              <BookOpen aria-hidden="true" className="size-3.5" />
              Documentation
            </a>
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-ink"
            >
              <ExternalLink aria-hidden="true" className="size-3.5" />
              Releases
            </a>
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="min-w-0">
            <StepLabel number="01" title="Install" icon={<Terminal aria-hidden="true" className="size-3.5" />} />
            <InstallGuide />
          </div>

          <div className="min-w-0">
            <StepLabel number="02" title="Run" />
            <CodePanel items={[...RUN_ITEMS]} />
          </div>

          <div className="min-w-0">
            <StepLabel number="03" title="Connect" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-panel/80 p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-dim">
                  MCP endpoint
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ink">
                  http://localhost:43127/mcp
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">
                  Streamable HTTP for any MCP client, or run{" "}
                  <code className="font-mono text-[10.5px] text-ink/80">codewise mcp</code>{" "}
                  for stdio.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-panel/80 p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-dim">
                  Agent guide resource
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ink">
                  codewise://docs/guide
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">
                  Copy the Agent instruction from the workspace Connection panel into your
                  agent's prompt or <code className="font-mono text-[10.5px] text-ink/80">AGENTS.md</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepLabel({
  number,
  title,
  icon,
}: {
  number: string;
  title: string;
  icon?: ReactNode;
}) {
  return (
    <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-dim">
      <span className="text-brand">{number}</span>
      <span>{title}</span>
      {icon ? <span className="text-muted">{icon}</span> : null}
    </div>
  );
}
