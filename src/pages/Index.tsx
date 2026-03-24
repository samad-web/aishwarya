import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero, { ScrollProgress } from "@/components/Hero";
import Section from "@/components/Section";
import Milestones from "@/components/Milestones";
import PracticeAreas from "@/components/PracticeAreas";
import Testimonial from "@/components/Testimonial";
import ContactInfo from "@/components/ContactInfo";
import StickyActionBar from "@/components/StickyActionBar";
import LoadingScreen from "@/components/LoadingScreen";
import { lawyerData } from "@/lib/lawyer-data";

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
            <p className="text-[13px] leading-[1.8] text-muted-foreground font-sans">
              {lawyerData.origin}
            </p>
          </Section>

          <OrnamentalDivider />

          <Milestones />

          <OrnamentalDivider />

          <PracticeAreas />

          <OrnamentalDivider />

          {/* Philosophy / About */}
          <Section title="The Practice" subtitle="What drives us">
            <p className="text-[13px] leading-[1.8] text-muted-foreground font-sans">
              {lawyerData.about}
            </p>
          </Section>

          <OrnamentalDivider />

          <Testimonial />

          <OrnamentalDivider />

          <ContactInfo />

          {/* Footer stamp */}
          <div className="text-center pt-4 pb-2">
            <p className="text-[9px] font-sans tracking-[0.2em] uppercase text-muted-foreground/50">
              {lawyerData.organization} &middot; Est. 2010
            </p>
          </div>

          <StickyActionBar />
        </motion.div>
      )}
    </>
  );
};

export default Index;
