import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import { lawyerData } from "@/lib/lawyer-data";

/* ── Floating particles with varied shapes ── */
function Particles() {
  const dots = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 1.5 + Math.random() * 4,
        dur: 5 + Math.random() * 7,
        delay: Math.random() * 4,
        drift: (Math.random() - 0.5) * 20,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((d) => (
        <motion.div
          key={d.id}
          className="absolute rounded-full bg-white/10"
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size }}
          animate={{
            y: [0, -40, 0],
            x: [0, d.drift, 0],
            opacity: [0.08, 0.35, 0.08],
          }}
          transition={{
            duration: d.dur,
            repeat: Infinity,
            delay: d.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ── Scale of Justice SVG ── */
function ScaleOfJustice() {
  return (
    <motion.svg
      viewBox="0 0 200 220"
      className="w-28 h-28 md:w-36 md:h-36"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* pillar */}
      <motion.rect
        x="96" y="80" width="8" height="120" rx="4"
        fill="url(#metalGrad)"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        style={{ transformOrigin: "100px 200px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
      />
      {/* base */}
      <motion.ellipse
        cx="100" cy="205" rx="40" ry="8"
        fill="url(#metalGrad)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      />
      {/* beam */}
      <motion.rect
        x="30" y="76" width="140" height="6" rx="3"
        fill="url(#metalGrad)"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        style={{ transformOrigin: "100px 79px" }}
        transition={{ duration: 0.6, delay: 0.5 }}
      />
      {/* top ornament */}
      <motion.circle
        cx="100" cy="74" r="8"
        fill="url(#metalGrad)"
        stroke="hsl(40 33% 95% / 0.3)"
        strokeWidth="1"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, type: "spring" }}
      />

      {/* left chain + pan */}
      <motion.g
        initial={{ y: 15 }}
        animate={{ y: [0, 3, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      >
        <line x1="38" y1="82" x2="38" y2="120" stroke="hsl(40 33% 95% / 0.5)" strokeWidth="1.5" />
        <motion.path
          d="M 18 120 Q 38 145 58 120"
          fill="none"
          stroke="url(#metalGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        />
        <line x1="18" y1="120" x2="38" y2="120" stroke="hsl(40 33% 95% / 0.3)" strokeWidth="1" />
        <line x1="58" y1="120" x2="38" y2="120" stroke="hsl(40 33% 95% / 0.3)" strokeWidth="1" />
      </motion.g>

      {/* right chain + pan */}
      <motion.g
        initial={{ y: -15 }}
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      >
        <line x1="162" y1="82" x2="162" y2="120" stroke="hsl(40 33% 95% / 0.5)" strokeWidth="1.5" />
        <motion.path
          d="M 142 120 Q 162 145 182 120"
          fill="none"
          stroke="url(#metalGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        />
        <line x1="142" y1="120" x2="162" y2="120" stroke="hsl(40 33% 95% / 0.3)" strokeWidth="1" />
        <line x1="182" y1="120" x2="162" y2="120" stroke="hsl(40 33% 95% / 0.3)" strokeWidth="1" />
      </motion.g>

      <defs>
        <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(40 33% 92%)" />
          <stop offset="40%" stopColor="hsl(40 30% 80%)" />
          <stop offset="70%" stopColor="hsl(40 33% 92%)" />
          <stop offset="100%" stopColor="hsl(38 25% 75%)" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

/* ── Main Loading Screen ── */
interface Props {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState<"loading" | "exiting">("loading");

  useEffect(() => {
    const timer = setTimeout(() => setPhase("exiting"), 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase === "exiting") {
      const t = setTimeout(onComplete, 700);
      return () => clearTimeout(t);
    }
  }, [phase, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
        style={{ backgroundColor: "hsl(354 85% 10%)" }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        animate={
          phase === "exiting"
            ? { opacity: 0, scale: 1.08 }
            : { opacity: 1, scale: 1 }
        }
      >
        {/* Radial glow behind scale */}
        <div
          className="absolute w-64 h-64 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(40 33% 80%) 0%, transparent 70%)" }}
        />

        <Particles />

        <ScaleOfJustice />

        {/* Organization name (small, above) */}
        <motion.p
          className="mt-6 text-[9px] font-sans tracking-[0.35em] uppercase"
          style={{ color: "hsl(40 33% 75% / 0.5)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
        >
          {lawyerData.organization}
        </motion.p>

        {/* Name */}
        <motion.h1
          className="mt-3 text-2xl md:text-3xl font-serif font-bold tracking-tight"
          style={{ color: "hsl(40 33% 95%)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
        >
          {lawyerData.name}
        </motion.h1>

        {/* Title */}
        <motion.p
          className="mt-2 text-[11px] md:text-xs font-sans tracking-[0.2em] uppercase"
          style={{ color: "hsl(40 33% 82%)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.7 }}
        >
          {lawyerData.title}
        </motion.p>

        {/* Expanding line */}
        <motion.div
          className="mt-6 h-px rounded-full"
          style={{ backgroundColor: "hsl(40 33% 80% / 0.35)" }}
          initial={{ width: 0 }}
          animate={{ width: 60 }}
          transition={{ delay: 2.1, duration: 0.6 }}
        />

        {/* Tagline reveal */}
        <motion.p
          className="mt-4 text-[11px] font-serif italic max-w-[240px] text-center leading-relaxed"
          style={{ color: "hsl(40 33% 80% / 0.6)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.5 }}
        >
          {lawyerData.tagline}
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
