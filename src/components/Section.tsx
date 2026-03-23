import { motion } from "framer-motion";

interface SectionProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
}

const Section = ({ title, children, delay = 0 }: SectionProps) => (
  <motion.section
    initial={{ y: 30, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
    className="px-6 py-8"
  >
    <h2 className="text-lg font-serif font-semibold text-foreground mb-1 tracking-tight">
      {title}
    </h2>
    <div className="w-8 h-0.5 bg-primary/40 rounded-full mb-4" />
    {children}
  </motion.section>
);

export default Section;
