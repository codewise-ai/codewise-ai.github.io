import type { ReactNode } from "react";

import { WindowDots } from "@/modules/shared/presentation/components/ui/WindowDots";

export function ArtifactCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-panel/90 shadow-[var(--cw-shadow)]">
      <div className="flex items-center justify-between gap-3 border-b border-line-2 px-3 py-2">
        <WindowDots />
        <span className="truncate font-mono text-[9.5px] text-dim">{title}</span>
      </div>
      {children}
    </div>
  );
}
