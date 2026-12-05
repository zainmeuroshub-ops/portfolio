import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Backdrop, CursorGlow, ScrollProgress } from "@/components/layout/Ambient";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { AILab } from "@/components/sections/AILab";
import { AIHub } from "@/components/sections/ai-hub/AIHub";
import { Services } from "@/components/sections/Services";
import { CVPanel } from "@/components/sections/CVPanel";
import { Contact } from "@/components/sections/Contact";
import { AssistantWidget } from "@/components/assistant/AssistantWidget";
import { SectionDivider } from "@/components/ui/Reveal";
import { getCvSize } from "@/lib/cv";

export default async function Home() {
  const cvSize = await getCvSize();
  const cvAvailable = cvSize !== null;

  return (
    <>
      <Backdrop />
      <CursorGlow />
      <CustomCursor />
      <ScrollProgress />
      <Navbar cvAvailable={cvAvailable} />
      <main id="main" className="relative">
        <Hero cvAvailable={cvAvailable} />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Projects />
        <AILab />
        <SectionDivider />
        <AIHub />
        <SectionDivider />
        <Services />
        <CVPanel size={cvSize} />
        <Contact />
      </main>
      <Footer />
      <AssistantWidget />
    </>
  );
}
