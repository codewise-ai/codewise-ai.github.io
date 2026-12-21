import { Github, Moon, Sun } from "lucide-react";

import { REPOSITORY_URL } from "@/modules/shared/application/constants/site-links";
import { BrandLogo } from "@/modules/shared/presentation/components/layout/BrandLogo";
import type { ColorTheme } from "@/modules/shared/presentation/hooks/useTheme";

export type SiteSection = "home" | "how-it-works";

export function SiteHeader({
  theme,
  onToggleTheme,
  active,
}: {
  theme: ColorTheme;
  onToggleTheme: () => void;
  active: SiteSection;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-5">
        <a href="/" aria-label="Codewise home" className="inline-flex items-center">
          <BrandLogo markClassName="size-[29px] sm:size-[32px]" wordClassName="h-[18px] sm:h-[21px]" />
        </a>

        <nav className="hidden items-center gap-7 text-[12px] font-medium md:flex">
          <a
            href="/how-it-works"
            className={
              active === "how-it-works" ? "text-ink" : "text-muted transition hover:text-ink"
            }
          >
            How it works
          </a>
          <a
            href={`${REPOSITORY_URL}#readme`}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition hover:text-ink"
          >
            Docs
          </a>
          <a
            href={REPOSITORY_URL}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition hover:text-ink"
          >
            GitHub
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="grid size-8 place-items-center rounded-lg border border-line bg-soft text-muted transition hover:bg-soft-2 hover:text-ink"
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" className="size-3.5" />
            ) : (
              <Moon aria-hidden="true" className="size-3.5" />
            )}
          </button>

          <a
            href={REPOSITORY_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Codewise on GitHub"
            title="Codewise on GitHub"
            className="hidden size-8 place-items-center rounded-lg border border-line bg-soft text-muted transition hover:bg-soft-2 hover:text-ink sm:grid"
          >
            <Github aria-hidden="true" className="size-3.5" />
          </a>

          <a
            href="/#get-started"
            className="btn btn-primary btn-sm h-8 rounded-lg px-3.5 text-[11px] font-semibold text-brand-ink shadow-none"
          >
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
