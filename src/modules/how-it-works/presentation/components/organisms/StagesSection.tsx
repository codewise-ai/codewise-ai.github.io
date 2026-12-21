import type { ReactNode } from "react";
import {
  AlertTriangle,
  Blocks,
  Check,
  Compass,
  Terminal,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";
import { Mono } from "@/modules/shared/presentation/components/ui/Mono";

import { ArtifactCard } from "../ui/ArtifactCard";
import { TONE_CLASSES, type Tone } from "../ui/tone";

export function StagesSection() {
  return (
    <section id="stages" className="scroll-mt-24 border-t border-line-2 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <Eyebrow tone="violet">The mechanism</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            From decisions to code, without losing the thread.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Three stages, one model. Each stage has its own MCP tools and a guide resource
            the agent can read, so the workflow is discoverable — not hidden in
            someone&apos;s head.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          <StageCard
            index="01"
            icon={Compass}
            tone="brand"
            title="Architecture design"
            subtitle="Define the rules once."
            description="Model your architecture as layers and reusable component types. Each type carries semantic placeholders and Scriban templates for the file path and — when you want it — the exact content. Capability types declare the slots a module must fill."
            bullets={[
              "Layers and component types",
              "Typed placeholders and their shapes",
              "Path and content templates",
              "Capability types and slots",
            ]}
            agentTools={["get_component_type_context", "preview_component", "apply_architecture"]}
            artifact={
              <ArtifactCard title="component type / repository">
                <div className="space-y-3 p-4 font-mono text-[10.5px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-ink">repository</span>
                    <span className="rounded border border-brand/20 bg-brand-soft px-1.5 py-0.5 text-[9px] text-brand">
                      complete
                    </span>
                  </div>
                  <div className="space-y-2 border-t border-line-2 pt-3">
                    <KV label="layer" value="infrastructure" />
                    <KV label="base" value="generic-repository" />
                    <KV
                      label="path template"
                      value="src/{{ layer }}/{{ cw.pascal_case componentId }}.ts"
                      accent
                    />
                    <KV label="content template" value="required · template.scriban" />
                  </div>
                  <div className="border-t border-line-2 pt-3">
                    <p className="text-[9px] uppercase tracking-[0.14em] text-dim">
                      Placeholders
                    </p>
                    <div className="mt-2 space-y-1.5">
                      <PlaceholderRow name="entity" shape="record · name, table, schema" />
                      <PlaceholderRow name="cached" shape="boolean" />
                    </div>
                  </div>
                </div>
              </ArtifactCard>
            }
          />

          <StageCard
            index="02"
            icon={Blocks}
            tone="violet"
            title="System design"
            subtitle="Shape the system from the blueprint."
            description="Define the boundaries every module shares, bind them into modules, and instantiate components and capabilities in dependency order. Every change is checked against the architecture model before it lands."
            bullets={[
              "Workspace boundary catalog",
              "Modules and their boundary bindings",
              "Components placed in layers",
              "Capabilities filling capability slots",
            ]}
            agentTools={["apply_system_design", "write_capability", "query_model"]}
            artifact={
              <ArtifactCard title="workspace / system design">
                <div className="space-y-3 p-4 font-mono text-[10.5px]">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.14em] text-dim">
                      Boundary catalog
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {["ordering", "billing", "catalog", "shared", "composition"].map((boundary) => (
                        <span
                          key={boundary}
                          className="rounded-md border border-line bg-panel px-2 py-0.5 text-[10px] text-ink/85"
                        >
                          {boundary}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-line-2 bg-canvas-2/70 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-ink">module · ordering</span>
                      <span className="text-[9.5px] text-brand">applied ✓</span>
                    </div>
                    <div className="mt-2 space-y-1.5 border-t border-line-2 pt-2">
                      <KV label="layers" value="domain · application · infrastructure" />
                      <KV label="boundaries" value="ordering → ordering, billing" />
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-line-2 pt-2">
                      <span className="rounded border border-line bg-panel px-1.5 py-0.5 text-[9.5px] text-ink">
                        crud
                      </span>
                      <span className="text-dim">→</span>
                      <span className="rounded border border-violet/25 bg-violet/10 px-1.5 py-0.5 text-[9.5px] text-violet">
                        entity-slot: Order
                      </span>
                      <span className="rounded border border-violet/25 bg-violet/10 px-1.5 py-0.5 text-[9.5px] text-violet">
                        repository-slot: OrderRepository
                      </span>
                    </div>
                  </div>
                  <p className="text-[9.5px] text-dim">dryRun supported · upsert by id</p>
                </div>
              </ArtifactCard>
            }
          />

          <StageCard
            index="03"
            icon={Terminal}
            tone="amber"
            title="Development"
            subtitle="Your agent writes the code. Codewise checks it."
            description="The agent previews, writes the source file and registers the component. Codewise rerenders the templates, verifies the path and content, records the SHA-256 hash and stores every placeholder value. On later edits, a sync check reports drift. Codewise never writes or edits source files."
            bullets={[
              "Agent owns source files",
              "Codewise owns the contract and the record",
              "Path, content and value validation",
              "Drift detected after external edits",
            ]}
            agentTools={[
              "write_component",
              "check_component_source_sync",
              "get_component_placeholder_values",
              "recipes",
            ]}
            artifact={
              <ArtifactCard title="development / write & check">
                <div className="p-4 font-mono text-[10.5px] leading-[1.8]">
                  <p>
                    <span className="text-brand">$</span>{" "}
                    <span className="text-ink">write_component ordering/cancel-order-handler</span>
                  </p>
                  <p className="text-ink/80">
                    <span className="text-brand">✓</span> path{" "}
                    <span className="text-dim">application/ordering/CancelOrderHandler.ts</span>
                  </p>
                  <p className="text-ink/80">
                    <span className="text-brand">✓</span> content matches template
                  </p>
                  <p className="text-ink/80">
                    <span className="text-brand">✓</span> values entity=Order · command=CancelOrder
                  </p>
                  <p className="text-ink/80">
                    <span className="text-brand">✓</span> sha256{" "}
                    <span className="text-dim">9f2c…a41e</span> recorded
                  </p>

                  <div className="my-2 h-px bg-line-2" />

                  <p className="text-dim"># later: the file is edited directly</p>
                  <p>
                    <span className="text-brand">$</span>{" "}
                    <span className="text-ink">check_component_source_sync</span>
                  </p>
                  <p className="text-amber">
                    <AlertTriangle aria-hidden="true" className="mr-1 inline size-3 align-[-2px]" />
                    drifted — hash differs from the registered source
                  </p>
                </div>
              </ArtifactCard>
            }
          />
        </div>
      </div>
    </section>
  );
}

function StageCard({
  index,
  icon: Icon,
  tone,
  title,
  subtitle,
  description,
  bullets,
  agentTools,
  artifact,
}: {
  index: string;
  icon: LucideIcon;
  tone: Tone;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  agentTools: string[];
  artifact: ReactNode;
}) {
  const colors = TONE_CLASSES[tone];
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-panel/70">
      <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="min-w-0 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className={`grid size-9 shrink-0 place-items-center rounded-xl border ${colors.icon}`}>
              <Icon aria-hidden="true" className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-dim">
                Stage {index}
              </p>
              <h3 className="text-[17px] font-semibold text-ink">{title}</h3>
            </div>
          </div>

          <p className="mt-4 text-[14px] font-semibold text-ink">{subtitle}</p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{description}</p>

          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2 text-[11.5px] text-ink/80">
                <Check aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-brand" />
                {bullet}
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-line-2 pt-4">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-dim">
              What the agent gets
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {agentTools.map((tool) => (
                <Mono key={tool}>{tool}</Mono>
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-w-0 items-center border-t border-line-2 bg-canvas-2/50 p-4 sm:p-6 lg:border-l lg:border-t-0">
          <div className="w-full min-w-0">{artifact}</div>
        </div>
      </div>
    </article>
  );
}

function KV({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="shrink-0 text-dim">{label}</span>
      <span className={`min-w-0 break-words text-right ${accent ? "text-brand" : "text-ink/85"}`}>
        {value}
      </span>
    </div>
  );
}

function PlaceholderRow({ name, shape }: { name: string; shape: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-line-2 bg-canvas-2/70 px-2.5 py-1.5">
      <span className="text-ink/90">{name}</span>
      <span className="text-right text-[9.5px] text-dim">{shape}</span>
    </div>
  );
}
