import { useState, type ReactNode } from "react";
import { Check, Terminal } from "lucide-react";

import { CodePanel } from "@/modules/shared/presentation/components/ui/CodePanel";
import { cn } from "@/modules/shared/presentation/utils/cn";

import {
  UNIX_INSTALL_COMMAND,
  UNIX_SHELLS,
  WINDOWS_SHELLS,
} from "../../../application/constants/site-content";

type OperatingSystem = "windows" | "unix";

export function InstallGuide() {
  const [os, setOs] = useState<OperatingSystem>("windows");
  const [windowsShellId, setWindowsShellId] = useState<string>(WINDOWS_SHELLS[0].id);
  const [unixShellId, setUnixShellId] = useState<string>(UNIX_SHELLS[0].id);

  const windowsShell =
    WINDOWS_SHELLS.find((shell) => shell.id === windowsShellId) ?? WINDOWS_SHELLS[0];
  const unixShell = UNIX_SHELLS.find((shell) => shell.id === unixShellId) ?? UNIX_SHELLS[0];

  return (
    <div className="min-w-0 rounded-2xl border border-line bg-panel/60 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-dim">
          <Terminal aria-hidden="true" className="size-3.5" />
          Install
        </div>
        <div
          role="tablist"
          aria-label="Operating system"
          className="inline-flex items-center gap-1 rounded-lg border border-line bg-canvas-2 p-1"
        >
          <OsTab active={os === "windows"} onClick={() => setOs("windows")}>
            Windows
          </OsTab>
          <OsTab active={os === "unix"} onClick={() => setOs("unix")}>
            macOS / Linux
          </OsTab>
        </div>
      </div>

      {os === "windows" ? (
        <div className="mt-3 min-w-0 space-y-3">
          <ShellTabs
            label="Windows shell"
            items={WINDOWS_SHELLS}
            activeId={windowsShellId}
            onSelect={setWindowsShellId}
          />
          <CodePanel
            items={[
              {
                label: windowsShell.label,
                code: windowsShell.install,
              },
            ]}
          />
          <p className="text-[11px] leading-relaxed text-muted">{windowsShell.pathNote}</p>
        </div>
      ) : (
        <div className="mt-3 min-w-0 space-y-3">
          <ShellTabs
            label="macOS / Linux shell"
            items={UNIX_SHELLS}
            activeId={unixShellId}
            onSelect={setUnixShellId}
          />
          <CodePanel
            items={[
              {
                label: unixShell.label,
                code: UNIX_INSTALL_COMMAND,
              },
            ]}
          />
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-dim">
              PATH setup for {unixShell.label}
            </p>
            <CodePanel
              items={[
                {
                  label: unixShell.pathTitle,
                  code: unixShell.pathCode,
                },
              ]}
            />
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              The installer links <code className="font-mono text-[10.5px] text-ink/80">~/.local/bin/codewise</code>.
              If that directory is already on your PATH, this step is not needed.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function OsTab({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition",
        active ? "bg-soft-2 text-ink" : "text-dim hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

function ShellTabs<T extends { id: string; label: string }>({
  label,
  items,
  activeId,
  onSelect,
}: {
  label: string;
  items: readonly T[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-medium text-dim">{label}:</span>
      <div role="tablist" aria-label={label} className="flex flex-wrap items-center gap-1">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(item.id)}
              className={cn(
                "inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] transition",
                active
                  ? "border-brand/30 bg-brand-soft text-brand"
                  : "border-line bg-canvas-2 text-muted hover:text-ink",
              )}
            >
              {active ? <Check aria-hidden="true" className="size-2.5" /> : null}
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
