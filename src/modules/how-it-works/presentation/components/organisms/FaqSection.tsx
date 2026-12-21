import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

const FAQS = [
  {
    q: "Does Codewise write or edit my code?",
    a: "No. Your coding agent owns source files. Codewise renders the expected path and content, validates what the agent wrote, records the hash and reports drift.",
  },
  {
    q: "Does it lock me into a single technology stack or a single agent?",
    a: "No. Codewise models are stack-agnostic and path and content templates are plain Scriban. It works with any MCP-capable agent over HTTP or stdio.",
  },
  {
    q: "Where does my architecture data live?",
    a: "In your repository's Codewise data directory (.codewise by default) and on a localhost port. Nothing is sent to a Codewise service.",
  },
  {
    q: "What happens if my agent ignores the model?",
    a: "You will see it. Unregistered or drifted files show up in coverage and sync checks, and the CI gate can fail the pull request before merge.",
  },
  {
    q: "Is it ready for production?",
    a: "Codewise is open source and currently in alpha. The model, CLI, UI and MCP server are usable today; expect the surface to evolve.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-line-2 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="min-w-0">
          <Eyebrow tone="dim">Questions</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            The short answers.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Everything else lives in the documentation on GitHub.
          </p>
        </div>

        <div className="min-w-0 space-y-2.5">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-line bg-panel/60 px-4 py-3.5 open:bg-panel/85"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-[14px] leading-none text-dim transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
