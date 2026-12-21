import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

const STACKS = [".NET / C#", "TypeScript", "JavaScript", "Python", "Java", "Go", "Any language"];
const AGENTS = ["Claude Code", "Cursor", "Codex", "VS Code", "Any MCP client"];

export function FitsSection() {
  return (
    <section className="border-t border-line-2 py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div className="min-w-0">
          <Eyebrow tone="dim">Fits your workflow</Eyebrow>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
            Bring your stack. Keep your agent.
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
            The model is language-agnostic and path and content templates are plain Scriban.
            Connect any MCP-capable agent and keep the tools your team already uses.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
          <ChipGroup title="Your stack" items={STACKS} note="File templates work for any language." />
          <ChipGroup title="Your agent" items={AGENTS} note="HTTP at /mcp or stdio via codewise mcp." />
        </div>
      </div>
    </section>
  );
}

function ChipGroup({
  title,
  items,
  note,
}: {
  title: string;
  items: string[];
  note: string;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-line bg-panel/60 p-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-dim">{title}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-lg border border-line bg-canvas-2 px-2.5 py-1 font-mono text-[10.5px] text-ink/85"
          >
            {item}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-muted">{note}</p>
    </div>
  );
}
