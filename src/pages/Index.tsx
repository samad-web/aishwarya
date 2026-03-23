import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import PracticeAreas from "@/components/PracticeAreas";
import ContactInfo from "@/components/ContactInfo";
import StickyActionBar from "@/components/StickyActionBar";
import LoadingScreen from "@/components/LoadingScreen";
import { lawyerData } from "@/lib/lawyer-data";

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  const handleComplete = useCallback(() => setLoaded(true), []);

  return (
    <>
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={handleComplete} />}
      </AnimatePresence>

      {loaded && (
        <div className="min-h-screen bg-background max-w-lg mx-auto pb-28">
          <Hero />
          <div className="w-16 h-px bg-border mx-auto" />
          <Section title="Background">
            <p className="text-sm leading-relaxed text-muted-foreground font-sans">
              {lawyerData.origin}
            </p>
          </Section>
          <div className="w-16 h-px bg-border mx-auto" />
          <PracticeAreas />
          <div className="w-16 h-px bg-border mx-auto" />
          <Section title="About">
            <p className="text-sm leading-relaxed text-muted-foreground font-sans">
              {lawyerData.about}
            </p>
          </Section>
          <div className="w-16 h-px bg-border mx-auto" />
          <ContactInfo />
          <StickyActionBar />
        </div>
      )}
    </>
  );
};

export default Index;
