import { SelectionProvider } from "@/components/SelectionContext";
import { ThemeProvider } from "@/components/ThemeContext";
import { LanguageProvider } from "@/components/LanguageContext";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ValueStrip } from "@/components/ValueStrip";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Approach } from "@/components/Approach";
import { FAQ } from "@/components/FAQ";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const revalidate = 3600;

export default function Home() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SelectionProvider>
          <div id="top" />
          <div id="scroll-sentinel" className="h-px w-full" aria-hidden />
          <Nav />
          <main>
            <Hero />
            <ValueStrip />
            <Services />
            <Process />
            <Approach />
            <FAQ />
            <ContactSection />
          </main>
          <Footer />
          <WhatsAppButton />
        </SelectionProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
