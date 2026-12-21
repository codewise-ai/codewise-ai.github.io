import {
  Code2,
  Layers,
  Lock,
  Plug,
  type LucideIcon,
} from "lucide-react";

const TRUST: Array<{ icon: LucideIcon; title: string; description: string }> = [
  { icon: Code2, title: "Open source", description: "Audit it, extend it, own it." },
  { icon: Lock, title: "Local-first", description: "Your code never leaves your machine." },
  { icon: Plug, title: "Agent-agnostic", description: "Works with any MCP-capable agent." },
  { icon: Layers, title: "Stack-agnostic", description: "Templates for .NET, TypeScript, Python and more." },
];

export function TrustStrip() {
  return (
    <section className="border-y border-line-2 bg-soft/40">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {TRUST.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-brand/20 bg-brand-soft text-brand">
              <Icon aria-hidden="true" className="size-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-ink">{title}</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
