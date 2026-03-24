import { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import { Quote, Star } from "lucide-react";
import { lawyerData } from "@/lib/lawyer-data";

const { testimonials } = lawyerData;

const AUTO_SCROLL_INTERVAL = 3500; // ms per card
const SCROLL_DURATION = 800; // ms for the smooth scroll animation

/* ── Single testimonial card ── */
function TestimonialCard({
  t,
  index,
  isActive,
}: {
  t: (typeof testimonials)[number];
  index: number;
  isActive: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? [30, -30] : [-20, 20],
  );

  return (
    <motion.div
      ref={cardRef}
      style={{ y }}
      className="shrink-0 w-[280px] snap-center"
    >
      <motion.div
        animate={{
          scale: isActive ? 1 : 0.94,
          opacity: isActive ? 1 : 0.55,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-olive-dark rounded-2xl px-5 py-6 h-full relative overflow-hidden"
      >
        {/* Corner decoration */}
        <Quote className="absolute -top-1 right-3 w-14 h-14 text-white/[0.04] rotate-180" />

        {/* Stars — staggered entrance */}
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.15 + i * 0.06,
                type: "spring",
                stiffness: 350,
                damping: 15,
              }}
            >
              <Star className="w-3 h-3 fill-amber-400/70 text-amber-400/70" />
            </motion.div>
          ))}
        </div>

        {/* Quote text with fade-slide */}
        <motion.blockquote
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-[12.5px] font-serif italic text-white/80 leading-[1.75]"
        >
          &ldquo;{t.quote}&rdquo;
        </motion.blockquote>

        {/* Author — slide in from left */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.4 }}
          className="mt-4 flex items-center gap-2.5"
        >
          <div className="w-6 h-px bg-white/20" />
          <div>
            <p className="text-[11px] font-sans font-semibold text-white/85">
              {t.author}
            </p>
            <p className="text-[9px] font-sans text-white/40 tracking-wide">
              {t.role}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ── Carousel dots ── */
function CarouselDots({
  count,
  active,
  onDotClick,
}: {
  count: number;
  active: number;
  onDotClick: (i: number) => void;
}) {
  return (
    <div className="flex justify-center gap-1.5 mt-5">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => onDotClick(i)}
          className={`h-1.5 rounded-full transition-all duration-500 ${
            i === active ? "w-6 bg-primary/60" : "w-1.5 bg-primary/20"
          }`}
          aria-label={`Go to testimonial ${i + 1}`}
        />
      ))}
    </div>
  );
}

/* ── Smooth scroll helper ── */
function smoothScrollTo(el: HTMLElement, target: number, duration: number) {
  const start = el.scrollLeft;
  const diff = target - start;
  let startTime: number | null = null;

  function step(timestamp: number) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    // easeInOutCubic
    const ease =
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    el.scrollLeft = start + diff * ease;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ── Main section ── */
const Testimonial = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const isInView = useInView(sectionRef, { amount: 0.4 });

  const CARD_WIDTH = 280 + 12; // card + gap

  // Scroll to a specific card
  const scrollToCard = useCallback(
    (index: number) => {
      const el = scrollRef.current;
      if (!el) return;
      smoothScrollTo(el, index * CARD_WIDTH, SCROLL_DURATION);
    },
    [CARD_WIDTH],
  );

  // Track which card is in view from manual scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const idx = Math.round(el.scrollLeft / CARD_WIDTH);
      setActiveIndex(Math.min(idx, testimonials.length - 1));
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [CARD_WIDTH]);

  // Pause auto-scroll on user touch/mouse interaction
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let timeout: ReturnType<typeof setTimeout>;

    const handleInteraction = () => {
      setUserInteracted(true);
      clearTimeout(timeout);
      // Resume auto-scroll after 6s of no interaction
      timeout = setTimeout(() => setUserInteracted(false), 6000);
    };

    el.addEventListener("pointerdown", handleInteraction);
    el.addEventListener("wheel", handleInteraction, { passive: true });
    return () => {
      el.removeEventListener("pointerdown", handleInteraction);
      el.removeEventListener("wheel", handleInteraction);
      clearTimeout(timeout);
    };
  }, []);

  // Auto-scroll when section is in view and user hasn't interacted
  useEffect(() => {
    if (!isInView || userInteracted) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % testimonials.length;
        scrollToCard(next);
        return next;
      });
    }, AUTO_SCROLL_INTERVAL);

    return () => clearInterval(timer);
  }, [isInView, userInteracted, scrollToCard]);

  // Dot click handler
  const handleDotClick = useCallback(
    (i: number) => {
      setActiveIndex(i);
      scrollToCard(i);
      setUserInteracted(true);
      setTimeout(() => setUserInteracted(false), 6000);
    },
    [scrollToCard],
  );

  return (
    <motion.section
      ref={sectionRef}
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="py-10"
    >
      <div className="px-6">
        <h2 className="text-lg font-serif font-semibold text-foreground mb-1 tracking-tight">
          Client Voices
        </h2>
        <div className="w-8 h-0.5 bg-primary/40 rounded-full mb-6" />
      </div>

      {/* Horizontal scroll carousel */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto px-6 pb-2 snap-x snap-mandatory scrollbar-hide"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {testimonials.map((t, i) => (
          <TestimonialCard
            key={t.author}
            t={t}
            index={i}
            isActive={i === activeIndex}
          />
        ))}
        {/* Trailing spacer */}
        <div className="shrink-0 w-6" />
      </div>

      <CarouselDots
        count={testimonials.length}
        active={activeIndex}
        onDotClick={handleDotClick}
      />
    </motion.section>
  );
};

export default Testimonial;
