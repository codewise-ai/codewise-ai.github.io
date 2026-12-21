import type { ReactNode } from "react";

const TONES = {
  brand: "text-brand",
  violet: "text-violet",
  amber: "text-amber",
  dim: "text-dim",
} as const;

export type EyebrowTone = keyof typeof TONES;

export function Eyebrow({
  children,
  tone = "brand",
}: {
  children: ReactNode;
  tone?: EyebrowTone;
}) {
  return (
    <p className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${TONES[tone]}`}>
      {children}
    </p>
  );
}
