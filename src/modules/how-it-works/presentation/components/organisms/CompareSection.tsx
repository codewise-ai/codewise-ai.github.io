import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

const COMPARE_ROWS = [
  {
    aspect: "Structure",
    rules: "Flat free text in one file",
    codewise: "Typed model: layers, boundaries, component types, capabilities, recipes",
  },
  {
    aspect: "Guidance",
    rules: "The agent may read it, skim it or miss it",
    codewise: "Served over MCP with stage guides, previews and context tools",
  },
  {
    aspect: "Validation",
    rules: "None — honor system",
    codewise: "Deterministic checks on path, content template and placeholder values",
  },
  {
    aspect: "Drift",
    rules: "Invisible once code is written",
    codewise: "SHA-256 source hashes, coverage statuses and sync checks",
  },
  {
    aspect: "Enforcement",
    rules: "Depends on the model remembering",
    codewise: "CI gate fails the pull request on drifted or unregistered files",
  },
  {
    aspect: "Portability",
    rules: "Different per agent and per author",
    codewise: "One model for every MCP-capable agent and every stack",
  },
];

export function CompareSection() {
  return (
    <section id="compare" className="scroll-mt-24 border-t border-line-2 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <Eyebrow tone="amber">Compare</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Not another rules file.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Rules files are a good start — and a weak contract. Here is what changes when
            architecture becomes a model instead of a paragraph.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-panel/70">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line text-[10px] font-semibold uppercase tracking-[0.14em]">
                  <th className="px-3 py-4 text-dim sm:px-5">Aspect</th>
                  <th className="px-3 py-4 text-muted sm:px-5">Rules file (AGENTS.md)</th>
                  <th className="bg-brand-soft/40 px-3 py-4 text-brand sm:px-5">Codewise</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.aspect} className="border-b border-line-2 last:border-b-0">
                    <td className="px-3 py-4 align-top text-[10.5px] font-semibold uppercase tracking-[0.1em] text-dim sm:px-5 sm:text-[11px]">
                      {row.aspect}
                    </td>
                    <td className="px-3 py-4 align-top text-[12px] leading-relaxed text-muted sm:px-5 sm:text-[12.5px]">
                      {row.rules}
                    </td>
                    <td className="bg-brand-soft/25 px-3 py-4 align-top text-[12px] leading-relaxed text-ink/90 sm:px-5 sm:text-[12.5px]">
                      {row.codewise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
