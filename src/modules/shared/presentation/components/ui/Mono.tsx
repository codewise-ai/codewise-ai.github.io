import type { ReactNode } from "react";

export function Mono({ children }: { children: ReactNode }) {
  return (
    <code className="rounded border border-line-2 bg-soft px-1.5 py-0.5 font-mono text-[10.5px] text-ink/85">
      {children}
    </code>
  );
}
