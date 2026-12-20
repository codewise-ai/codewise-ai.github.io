import { BrandLogo } from "@/modules/shared/presentation/components/layout/BrandLogo";

import { RELEASES_URL, REPOSITORY_URL } from "../../../application/constants/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line-2">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo markClassName="size-7" wordClassName="h-[16px]" />
          <span className="hidden h-4 w-px bg-line sm:block" />
          <p className="text-[11px] text-dim">Architecture-aware coding workspace</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-muted">
          <a href="#features" className="transition hover:text-ink">
            Features
          </a>
          <a href="#get-started" className="transition hover:text-ink">
            Get started
          </a>
          <a
            href={REPOSITORY_URL}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-ink"
          >
            Releases
          </a>
          <span className="text-dim">© {new Date().getFullYear()} Codewise</span>
        </div>
      </div>
    </footer>
  );
}
