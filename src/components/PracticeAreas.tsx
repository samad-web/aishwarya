import { motion } from "framer-motion";
import {
  Building2,
  Scale,
  Lightbulb,
  FileSignature,
  Handshake,
  Landmark,
} from "lucide-react";
import { lawyerData } from "@/lib/lawyer-data";

const icons = [Building2, Scale, Lightbulb, FileSignature, Handshake, Landmark];

/*
 * Alternating palette — pairs share a visual weight so each
 * row feels balanced. Dark cards sit next to light ones.
 */
const cardStyles = [
  {
    bg: "bg-[hsl(354_85%_10%)]",
    text: "text-white",
    sub: "text-white/50",
    iconBg: "bg-white/10",
    iconColor: "text-white/75",
  },
  {
    bg: "bg-[hsl(38_28%_84%)]",
    text: "text-[hsl(354_30%_15%)]",
    sub: "text-[hsl(354_20%_30%/0.6)]",
    iconBg: "bg-[hsl(354_30%_15%/0.07)]",
    iconColor: "text-[hsl(354_30%_15%/0.55)]",
  },
  {
    bg: "bg-[hsl(354_40%_68%)]",
    text: "text-[hsl(354_30%_15%)]",
    sub: "text-[hsl(354_25%_20%/0.55)]",
    iconBg: "bg-[hsl(354_30%_15%/0.07)]",
    iconColor: "text-[hsl(354_30%_15%/0.5)]",
  },
  {
    bg: "bg-[hsl(354_75%_20%)]",
    text: "text-white",
    sub: "text-white/50",
    iconBg: "bg-white/10",
    iconColor: "text-white/75",
  },
  {
    bg: "bg-[hsl(354_65%_28%)]",
    text: "text-white",
    sub: "text-white/50",
    iconBg: "bg-white/10",
    iconColor: "text-white/75",
  },
  {
    bg: "bg-[hsl(36_25%_78%)]",
    text: "text-[hsl(354_30%_15%)]",
    sub: "text-[hsl(354_20%_30%/0.6)]",
    iconBg: "bg-[hsl(354_30%_15%/0.07)]",
    iconColor: "text-[hsl(354_30%_15%/0.55)]",
  },
];

const PracticeAreas = () => (
  <motion.section
    initial={{ y: 30, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5 }}
    className="px-6 py-10"
  >
    <h2 className="text-lg font-serif font-semibold text-foreground mb-1 tracking-tight">
      Areas of Practice
    </h2>
    <div className="w-8 h-0.5 bg-primary/40 rounded-full mb-6" />

    <div className="grid grid-cols-2 gap-3">
      {lawyerData.practiceAreas.map((area, i) => {
        const Icon = icons[i % icons.length];
        const s = cardStyles[i % cardStyles.length];

        return (
          <motion.div
            key={area.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
            whileTap={{ scale: 0.97 }}
            className={`relative overflow-hidden rounded-2xl p-4 pb-5 cursor-default flex flex-col ${s.bg}`}
            style={{
              boxShadow: "0 3px 16px -5px hsl(354 30% 15% / 0.12)",
            }}
          >
            {/* Subtle decorative blob */}
            <div
              className="absolute -right-5 -bottom-5 w-20 h-20 rounded-full opacity-[0.06]"
              style={{ background: "radial-gradient(circle, white, transparent 70%)" }}
            />

            {/* Icon */}
            <div
              className={`w-8 h-8 rounded-lg ${s.iconBg} flex items-center justify-center mb-3`}
            >
              <Icon className={`w-4 h-4 ${s.iconColor}`} />
            </div>

            {/* Title */}
            <h3 className={`text-[13px] font-sans font-bold leading-snug ${s.text}`}>
              {area.title}
            </h3>

            {/* Description */}
            <p className={`text-[10.5px] font-sans leading-relaxed mt-1.5 ${s.sub}`}>
              {area.desc}
            </p>
          </motion.div>
        );
      })}
    </div>
  </motion.section>
);

export default PracticeAreas;
