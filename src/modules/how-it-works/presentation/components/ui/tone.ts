export type Tone = "brand" | "violet" | "amber";

export const TONE_CLASSES: Record<Tone, { icon: string; text: string }> = {
  brand: { icon: "border-brand/20 bg-brand-soft text-brand", text: "text-brand" },
  violet: { icon: "border-violet/20 bg-violet/10 text-violet", text: "text-violet" },
  amber: { icon: "border-amber/20 bg-amber/10 text-amber", text: "text-amber" },
};
