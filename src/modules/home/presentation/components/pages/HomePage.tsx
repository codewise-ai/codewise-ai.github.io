import { useTheme } from "@/modules/shared/presentation/hooks/useTheme";

import { FeaturesSection } from "../organisms/FeaturesSection";
import { GetStartedSection } from "../organisms/GetStartedSection";
import { HeroSection } from "../organisms/HeroSection";
import { SiteFooter } from "../organisms/SiteFooter";
import { SiteHeader } from "../organisms/SiteHeader";

export function HomePage() {
  const { theme, toggle } = useTheme();

  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <SiteHeader theme={theme} onToggleTheme={toggle} />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <GetStartedSection />
      </main>
      <SiteFooter />
    </div>
  );
}
