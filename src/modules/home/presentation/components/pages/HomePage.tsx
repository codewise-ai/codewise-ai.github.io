import { SiteFooter } from "@/modules/shared/presentation/components/layout/SiteFooter";
import { SiteHeader } from "@/modules/shared/presentation/components/layout/SiteHeader";
import { useTheme } from "@/modules/shared/presentation/hooks/useTheme";

import { AnswerSection } from "../organisms/AnswerSection";
import { ChallengeSection } from "../organisms/ChallengeSection";
import { CompareTeaserSection } from "../organisms/CompareTeaserSection";
import { FitsSection } from "../organisms/FitsSection";
import { GetStartedSection } from "../organisms/GetStartedSection";
import { HeroSection } from "../organisms/HeroSection";
import { OutcomesSection } from "../organisms/OutcomesSection";
import { TrustStrip } from "../organisms/TrustStrip";

export function HomePage() {
  const { theme, toggle } = useTheme();

  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <SiteHeader theme={theme} onToggleTheme={toggle} active="home" />
      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <ChallengeSection />
        <AnswerSection />
        <OutcomesSection />
        <CompareTeaserSection />
        <FitsSection />
        <GetStartedSection />
      </main>
      <SiteFooter />
    </div>
  );
}
