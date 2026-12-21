import { Eyebrow } from "@/modules/shared/presentation/components/ui/Eyebrow";

import { TONE_CLASSES, type Tone } from "../ui/tone";

const EXAMPLE_STEPS: Array<{
  step: string;
  title: string;
  tone: Tone;
  description: string;
  output: string;
}> = [
  {
    step: "1",
    title: "Define the contract",
    tone: "brand",
    description:
      "A capability type declares a slot for the component type command-handler. Its path template fixes where handlers live; its placeholders describe what each handler carries.",
    output: "path → src/application/{{ module }}/{{ cw.pascal_case componentId }}.ts",
  },
  {
    step: "2",
    title: "Plan the change",
    tone: "violet",
    description:
      "Recipe cancel-order adds one handler to module ordering under the application boundary, with the values it needs. check_recipe validates the plan against the model before any code exists.",
    output: "recipe cancel-order · add cancel-order-handler · entity=Order · command=CancelOrder",
  },
  {
    step: "3",
    title: "Let the agent build",
    tone: "brand",
    description:
      "The agent previews the component, writes CancelOrderHandler.ts and registers it with write_component. Codewise verifies path and content, records the SHA-256 and stores the values.",
    output: "✓ path · ✓ content · ✓ sha256 recorded · 0 drift",
  },
  {
    step: "4",
    title: "Catch the drift",
    tone: "amber",
    description:
      "A later edit touches OrderService.ts directly. check_component_source_sync reports drifted, and the pull request check fails until the change is registered or reverted.",
    output: "⚠ OrderService.ts drifted → codewise verify fails the PR",
  },
];

export function ExampleSection() {
  return (
    <section id="example" className="scroll-mt-24 border-t border-line-2 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <Eyebrow tone="violet">Example</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Adding order cancellation to a TypeScript API.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            One walkthrough across the three stages. The same flow works for .NET, Python,
            Java or any stack with file templates.
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {["TypeScript", "module: ordering", "boundary: application", "capability: command"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-line bg-panel/70 px-2.5 py-1 font-mono text-[10.5px] text-muted"
                >
                  {chip}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {EXAMPLE_STEPS.map((item) => {
            const colors = TONE_CLASSES[item.tone];
            return (
              <article
                key={item.step}
                className="flex min-w-0 flex-col rounded-2xl border border-line bg-panel/70 p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg border font-mono text-[11px] font-semibold ${colors.icon}`}
                  >
                    {item.step}
                  </span>
                  <h3 className="text-[15px] font-semibold text-ink">{item.title}</h3>
                </div>
                <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{item.description}</p>
                <div className="mt-4 flex-1" />
                <div className="rounded-lg border border-line-2 bg-canvas-2/80 px-3 py-2.5 font-mono text-[10px] leading-relaxed text-ink/80">
                  {item.output}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
