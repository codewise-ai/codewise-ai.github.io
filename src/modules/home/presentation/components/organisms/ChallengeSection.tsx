import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

const SYMPTOMS = [
  {
    index: "01",
    title: "Wrong place",
    description:
      "Code lands in the wrong layer or module, and nobody notices until it is expensive to move.",
  },
  {
    index: "02",
    title: "A second pattern",
    description:
      "Each prompt reinvents conventions the team already settled on — and the codebase ends up with two of everything.",
  },
  {
    index: "03",
    title: "Decisions trapped in prompts",
    description:
      "Standards live in chat threads and rules files instead of a model you can review, version and evolve.",
  },
] as const;

export function ChallengeSection() {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div className="min-w-0">
          <Eyebrow tone="amber">The challenge</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Agents ship fast. Architecture drifts quietly.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            An agent can write a service in minutes — in the wrong layer, past a boundary,
            or in a shape nobody agreed on. Code review catches some of it, late. The rest
            becomes drift.
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            The faster implementation gets, the less human supervision can keep up. Speed is
            no longer the bottleneck — keeping the codebase coherent is.
          </p>
        </div>

        <div className="min-w-0 space-y-3">
          {SYMPTOMS.map((symptom) => (
            <article
              key={symptom.index}
              className="flex gap-4 rounded-2xl border border-line bg-panel/70 p-5"
            >
              <span className="font-mono text-[11px] font-semibold text-amber">
                {symptom.index}
              </span>
              <div className="min-w-0">
                <h3 className="text-[13.5px] font-semibold text-ink">{symptom.title}</h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                  {symptom.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
