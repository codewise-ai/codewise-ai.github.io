import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "../../utils/cn";

export interface CodePanelItem {
  label: string;
  code: string;
}

type CopyState = "idle" | "copied" | "manual";

export function CodePanel({
  items,
  className,
}: {
  items: CodePanelItem[];
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);
  const codeRef = useRef<HTMLElement | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    },
    [],
  );

  const activeItem = items[activeIndex] ?? items[0];

  const resetCopyState = () => {
    setCopyState("idle");
  };

  const scheduleReset = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
    }
    timer.current = window.setTimeout(resetCopyState, 2500);
  };

  const copy = async () => {
    if (!activeItem) {
      return;
    }

    if (await writeClipboard(activeItem.code)) {
      setCopyState("copied");
    } else {
      selectElementText(codeRef.current);
      setCopyState("manual");
    }
    scheduleReset();
  };

  const label =
    copyState === "copied"
      ? "Copied"
      : copyState === "manual"
        ? "Selected — press Ctrl+C to copy"
        : "Copy command";

  return (
    <div
      className={cn(
        "min-w-0 max-w-full overflow-hidden rounded-xl border border-line bg-canvas-2 shadow-[var(--cw-shadow)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-line bg-panel/60 px-3 py-2">
        <div className="flex min-w-0 items-center gap-1">
          {items.length > 1 ? (
            items.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  resetCopyState();
                }}
                className={cn(
                  "rounded-md px-2 py-1 text-[10px] font-medium tracking-wide transition",
                  index === activeIndex
                    ? "bg-soft-2 text-ink"
                    : "text-dim hover:bg-soft hover:text-ink",
                )}
              >
                {item.label}
              </button>
            ))
          ) : (
            <span className="px-1 font-mono text-[10px] tracking-wide text-dim">
              {activeItem?.label}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={copy}
          aria-label={label}
          title={label}
          className={cn(
            "inline-flex h-7 min-w-7 shrink-0 items-center justify-center gap-1 rounded-md px-1.5 transition hover:bg-soft hover:text-ink",
            copyState === "manual" ? "text-amber" : "text-dim",
          )}
        >
          {copyState === "copied" ? (
            <Check aria-hidden="true" className="size-3.5 text-brand" />
          ) : (
            <Copy aria-hidden="true" className="size-3.5" />
          )}
          {copyState === "manual" ? (
            <span className="whitespace-nowrap text-[9px] font-medium">Press Ctrl+C</span>
          ) : null}
        </button>
      </div>
      <pre className="w-full max-w-full overflow-x-auto whitespace-pre-wrap break-all p-4 font-mono text-[12px] leading-relaxed text-ink/90 sm:whitespace-pre sm:break-normal">
        <code ref={codeRef}>{activeItem?.code}</code>
      </pre>
    </div>
  );
}

async function writeClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise<never>((_, reject) => {
          window.setTimeout(() => reject(new Error("Clipboard write timed out.")), 600);
        }),
      ]);
      return true;
    } catch {
      // Embedded browsers can deny the async Clipboard API; try the selection command next.
    }
  }

  return copyWithSelection(text);
}

function copyWithSelection(text: string): boolean {
  if (typeof document.execCommand !== "function") {
    return false;
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "-9999px";
  area.style.opacity = "0";
  document.body.appendChild(area);
  const activeElement = document.activeElement as HTMLElement | null;
  area.focus();
  area.select();
  area.setSelectionRange(0, text.length);

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(area);
    activeElement?.focus?.();
  }
}

function selectElementText(element: HTMLElement | null) {
  if (!element) {
    return;
  }

  const selection = window.getSelection();
  if (!selection) {
    return;
  }

  const range = document.createRange();
  range.selectNodeContents(element);
  selection.removeAllRanges();
  selection.addRange(range);
}
