import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "../../utils/cn";

export interface CodePanelItem {
  label: string;
  code: string;
}

export function CodePanel({
  items,
  className,
}: {
  items: CodePanelItem[];
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    },
    [],
  );

  const activeItem = items[activeIndex] ?? items[0];

  const copy = async () => {
    if (!activeItem) {
      return;
    }

    if (await writeClipboard(activeItem.code)) {
      setCopied(true);
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } else {
      setCopied(false);
    }
  };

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
                  setCopied(false);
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
          aria-label={copied ? "Copied" : "Copy command"}
          title={copied ? "Copied" : "Copy command"}
          className="grid size-7 shrink-0 place-items-center rounded-md text-dim transition hover:bg-soft hover:text-ink"
        >
          {copied ? (
            <Check aria-hidden="true" className="size-3.5 text-brand" />
          ) : (
            <Copy aria-hidden="true" className="size-3.5" />
          )}
        </button>
      </div>
      <pre className="w-full max-w-full overflow-x-auto whitespace-pre-wrap break-all p-4 font-mono text-[12px] leading-relaxed text-ink/90 sm:whitespace-pre sm:break-normal">
        <code>{activeItem?.code}</code>
      </pre>
    </div>
  );
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the selection-based command.
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(area);
  }
}
