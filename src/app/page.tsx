import { BootIntro } from "@/components/sections/BootIntro";
import { ContactTerminalCTA } from "@/components/sections/ContactTerminalCTA";
import { CyberPunjabScene } from "@/components/sections/CyberPunjabScene";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HeroCommandCenter } from "@/components/sections/HeroCommandCenter";
import { IdentityStrip } from "@/components/sections/IdentityStrip";
import { ProcessPipeline } from "@/components/sections/ProcessPipeline";

export default function Home() {
  return (
    <main>
      <BootIntro />
      <HeroCommandCenter />
      <IdentityStrip />
      <FeaturedProjects />
      <ProcessPipeline />
      <CyberPunjabScene />
      <ContactTerminalCTA />
    </main>
  );
}
