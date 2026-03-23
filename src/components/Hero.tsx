import { motion } from "framer-motion";
import portrait from "@/assets/lawyer-portrait.jpg";
import { lawyerData } from "@/lib/lawyer-data";

const Hero = () => (
  <section className="flex flex-col items-center pt-16 pb-10 px-6 text-center">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-36 h-36 rounded-full overflow-hidden border-4 border-primary/20 shadow-elevated mb-6"
    >
      <img
        src={portrait}
        alt={lawyerData.name}
        className="w-full h-full object-cover"
      />
    </motion.div>
    <motion.h1
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="text-3xl md:text-4xl font-serif font-semibold text-foreground tracking-tight"
    >
      {lawyerData.name}
    </motion.h1>
    <motion.p
      initial={{ y: 15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      className="text-sm font-sans font-medium tracking-widest uppercase text-primary mt-2"
    >
      {lawyerData.title}
    </motion.p>
    <motion.p
      initial={{ y: 15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="text-muted-foreground text-sm mt-3 max-w-xs italic font-serif"
    >
      "{lawyerData.tagline}"
    </motion.p>
  </section>
);

export default Hero;
