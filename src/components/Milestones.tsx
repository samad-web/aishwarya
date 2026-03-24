import { motion } from "framer-motion";
import { lawyerData } from "@/lib/lawyer-data";

const Milestones = () => (
  <motion.section
    initial={{ y: 30, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5 }}
    className="px-6 py-10"
  >
    <h2 className="text-lg font-serif font-semibold text-foreground mb-1 tracking-tight">
      The Journey
    </h2>
    <p className="text-[11px] font-sans text-muted-foreground mb-1 tracking-wide">
      Key milestones along the way
    </p>
    <div className="w-8 h-0.5 bg-primary/40 rounded-full mb-7" />

    <div className="relative ml-4">
      {/* Vertical gradient line */}
      <div className="absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-primary/50 via-primary/25 to-primary/5" />

      <div className="space-y-6">
        {lawyerData.milestones.map((m, i) => (
          <motion.div
            key={m.year}
            initial={{ x: -15, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.45, ease: "easeOut" }}
            className="relative pl-8 group"
          >
            {/* Animated dot with ring */}
            <div className="absolute left-0 top-1 -translate-x-1/2">
              <div className="w-3 h-3 rounded-full border-2 border-primary bg-background transition-colors group-hover:bg-primary/20" />
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-xs font-serif font-bold text-primary shrink-0">
                {m.year}
              </span>
              <span className="text-[13px] font-sans text-foreground/80 leading-snug">
                {m.event}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.section>
);

export default Milestones;
