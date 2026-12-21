import type { ReactNode } from "react";
import {
  BookOpen,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";
import { Mono } from "@/modules/shared/presentation/components/ui/Mono";

import { ArtifactCard } from "../ui/ArtifactCard";
import { TONE_CLASSES, type Tone } from "../ui/tone";

const MCP_CONFIG = `{
  "mcpServers": {
    "codewise": {
      "type": "http",
      "url": "http://localhost:43127/mcp"
    }
  }
}`;

export function AgentIntegrationSection() {
  return (
    <section id="mcp" className="scroll-mt-24 border-t border-line-2 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div className="min-w-0">
          <Eyebrow>Agent integration</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Plug in the agent you already use.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            Codewise runs as a local service and speaks MCP. No vendor agent, no cloud
            account, no new editor — connect the client your team already works in.
          </p>

          <div className="mt-7 space-y-5">
            <IntegrationPoint icon={Server} title="One local endpoint" tone="brand">
              <Mono>codewise run</Mono> serves the UI, HTTP API and MCP at{" "}
              <Mono>http://localhost:43127/mcp</Mono>. Prefer stdio? Run{" "}
              <Mono>codewise mcp</Mono>.
            </IntegrationPoint>

            <IntegrationPoint icon={BookOpen} title="Docs the agent can read" tone="violet">
              One entry resource, <Mono>codewise://docs/guide</Mono>, wraps the three stage
              guides: architecture-design, system-design and development.
            </IntegrationPoint>

            <IntegrationPoint icon={Workflow} title="Tools for every step" tone="amber">
              GraphQL model queries, component previews, recipe plans (
              <Mono>save_recipe</Mono>, <Mono>check_recipe</Mono>), specifications and sync
              checks.
            </IntegrationPoint>
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          <ArtifactCard title="connect / streamable http">
            <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-ink/85">
              <code>{MCP_CONFIG}</code>
            </pre>
          </ArtifactCard>

          <div className="rounded-2xl border border-line bg-panel/70 p-5">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-dim">
              Works with
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Claude Code", "Cursor", "Codex", "VS Code", "Any MCP client"].map((agent) => (
                <span
                  key={agent}
                  className="rounded-lg border border-line bg-canvas-2 px-2.5 py-1 font-mono text-[10.5px] text-ink/85"
                >
                  {agent}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              Everything stays on your machine: the model, the source files and the endpoint.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function IntegrationPoint({
  icon: Icon,
  title,
  tone,
  children,
}: {
  icon: LucideIcon;
  title: string;
  tone: Tone;
  children: ReactNode;
}) {
  const colors = TONE_CLASSES[tone];
  return (
    <div className="flex gap-3.5">
      <span className={`grid size-8 shrink-0 place-items-center rounded-lg border ${colors.icon}`}>
        <Icon aria-hidden="true" className="size-3.5" />
      </span>
      <div className="min-w-0">
        <h3 className="text-[13px] font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-[12px] leading-relaxed text-muted">{children}</p>
      </div>
    </div>
  );
}
