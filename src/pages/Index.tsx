import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero, { ScrollProgress } from "@/components/Hero";
import Section from "@/components/Section";
import PracticeAreas from "@/components/PracticeAreas";
import ContactInfo from "@/components/ContactInfo";
import StickyActionBar from "@/components/StickyActionBar";
import LoadingScreen from "@/components/LoadingScreen";

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2">
      <div className="w-8 h-px bg-border" />
      <div className="w-1.5 h-1.5 rounded-full bg-primary/25" />
      <div className="w-8 h-px bg-border" />
    </div>
  );
}

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  const handleComplete = useCallback(() => setLoaded(true), []);

  return (
    <>
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={handleComplete} />}
      </AnimatePresence>

      {loaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-depth max-w-lg mx-auto pb-40"
        >
          <ScrollProgress />
          <Hero />

          <OrnamentalDivider />

          {/* Origin story */}
          <Section title="The Story" subtitle="How it all began">
            <span className="text-[13px] leading-[1.8] text-muted-foreground font-sans">
              I Aishwarya Sriramadesikan chose the law not as a career but as a calling, with my sharp legal mind honed through year of practice, I have built a reputation for unwavering dedication to my clients and meticulous courtroom strategy across courts in Tamil Nadu and beyond driven with deep-rooted passion for justice            </span>
          </Section>

          <OrnamentalDivider />

          <PracticeAreas />

          <OrnamentalDivider />

          {/* Philosophy / About */}
          <Section title="The Practice" subtitle="What drives us">
            <span className="text-[13px] leading-[1.8] text-muted-foreground font-sans">
              Today, LEXION stands as a trusted name in legal counsel — where strategy meets integrity. Aishwarya leads a focused practice built on one belief: every client deserves counsel that is not just competent, but courageous. Whether navigating complex corporate structures or representing families in critical disputes, the approach remains the same — meticulous preparation, fearless advocacy, and absolute transparency.
            </span>
          </Section>

          <OrnamentalDivider />

          <ContactInfo />

          {/* Footer stamp */}
          <div className="text-center pt-4 pb-2">
            <p className="text-[9px] font-sans tracking-[0.2em] uppercase text-muted-foreground/50">
              LEXION &middot; 2026
            </p>
          </div>

          <StickyActionBar />
        </motion.div>
      )}
    </>
  );
};

export default Index;
