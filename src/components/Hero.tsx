import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import portrait from "@/assets/lawyer-portrait.jpeg";
import { lawyerData } from "@/lib/lawyer-data";

/* ── Animated counter ── */
function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = Math.max(1, Math.floor(value / 40));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/* ── Scroll progress bar ── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary/70 z-50 origin-left"
      style={{ scaleX }}
    />
  );
}

/* ── Decorative grid pattern for header ── */
function HeaderPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.03]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

const Hero = () => (
  <section className="relative overflow-hidden">
    {/* Dark olive header */}
    <div className="bg-olive-dark h-60 relative overflow-hidden">
      <HeaderPattern />

      {/* Animated gradient blobs */}
      <motion.div
        className="absolute -top-20 -right-20 w-60 h-60 rounded-full"
        style={{ background: "radial-gradient(circle, hsl(354 60% 25% / 0.4) 0%, transparent 70%)" }}
        animate={{ x: [0, 15, 0], y: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full"
        style={{ background: "radial-gradient(circle, hsl(40 30% 50% / 0.15) 0%, transparent 70%)" }}
        animate={{ x: [0, -10, 0], y: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Organization badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="absolute top-5 left-0 right-0 text-center"
      >
        <span className="inline-flex items-center gap-2 text-[9px] font-sans font-semibold tracking-[0.3em] uppercase text-white/30">
          <span className="w-4 h-px bg-white/20" />
          {lawyerData.organization}
          <span className="w-4 h-px bg-white/20" />
        </span>
      </motion.div>
    </div>

    {/* Overlapping profile + identity */}
    <div className="relative -mt-24 flex flex-col items-center px-6 text-center">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        {/* Double glow ring */}
        <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-olive-light/30 via-primary/15 to-olive-light/30 blur-lg opacity-70 animate-[pulse_4s_ease-in-out_infinite]" />
        <div className="absolute -inset-1 rounded-full bg-gradient-to-b from-primary/20 to-transparent" />
        <div className="relative w-44 h-44 rounded-full overflow-hidden border-[5px] border-background shadow-elevated">
          <img
            src={portrait}
            alt={lawyerData.name}
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      <motion.h1
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
        className="mt-5 text-[28px] md:text-4xl font-serif font-bold text-foreground tracking-tight leading-tight"
      >
        {lawyerData.name}
      </motion.h1>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        className="flex items-center gap-2 mt-3 origin-center"
      >
        <div className="w-6 h-px bg-primary/30" />
        <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
        <div className="w-6 h-px bg-primary/30" />
      </motion.div>

      <motion.p
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-primary mt-2.5"
      >
        {lawyerData.title}
      </motion.p>

      <motion.p
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.5 }}
        className="text-muted-foreground text-[13px] mt-4 max-w-[280px] italic font-serif leading-relaxed"
      >
        &ldquo;{lawyerData.tagline}&rdquo;
      </motion.p>

      {/* Stats ribbon with glass-like cards */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        className="mt-8 w-full grid grid-cols-3 gap-2"
      >
        {/* {lawyerData.stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center py-4 px-2 rounded-2xl bg-card border border-border/60"
            style={{ boxShadow: "0 2px 12px -3px hsl(354 30% 20% / 0.05)" }}
          >
            <span className="text-xl font-serif font-bold text-foreground">
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            </span>
            <span className="text-[8px] font-sans font-semibold tracking-wider uppercase text-muted-foreground mt-1.5 leading-tight text-center">
              {stat.label}
            </span>
          </div>
        ))} */}
      </motion.div>
    </div>
  </section>
);

export default Hero;
