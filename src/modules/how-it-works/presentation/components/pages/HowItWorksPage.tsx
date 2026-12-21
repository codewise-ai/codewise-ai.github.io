import { SiteFooter } from "@/modules/shared/presentation/components/layout/SiteFooter";
import { SiteHeader } from "@/modules/shared/presentation/components/layout/SiteHeader";
import { useTheme } from "@/modules/shared/presentation/hooks/useTheme";

import { AgentIntegrationSection } from "../organisms/AgentIntegrationSection";
import { CompareSection } from "../organisms/CompareSection";
import { ExampleSection } from "../organisms/ExampleSection";
import { FaqSection } from "../organisms/FaqSection";
import { FinalCtaSection } from "../organisms/FinalCtaSection";
import { GuardrailsSection } from "../organisms/GuardrailsSection";
import { IntroSection } from "../organisms/IntroSection";
import { StagesSection } from "../organisms/StagesSection";

export function HowItWorksPage() {
  const { theme, toggle } = useTheme();

  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <SiteHeader theme={theme} onToggleTheme={toggle} active="how-it-works" />
      <main className="flex-1">
        <IntroSection />
        <StagesSection />
        <AgentIntegrationSection />
        <GuardrailsSection />
        <ExampleSection />
        <CompareSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
