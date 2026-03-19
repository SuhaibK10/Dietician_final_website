"use client";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE, CREDENTIALS } from "@/lib/constants";
import GoldButton from "./ui/GoldButton";
import Pill from "./ui/Pill";
import GradientText from "./ui/GradientText";
import GlassCard from "./ui/GlassCard";

// ============================================================
// HERO CAROUSEL CONFIG
// Add/remove/reorder slides here
// ============================================================
const HERO_SLIDES = [
  {
    src: "/images/award-taking.jpg",
    alt: "Nasreen Ara receiving Kiran Bedi Award at NariNutriCon 2025",
    objectPosition: "center 20%", // crop focus on upper body
  },
  {
    src: "/images/headshot.webp",
    alt: "Dietician Nasreen Ara — Professional Headshot",
    objectPosition: "center top",
  },
];

const SLIDE_DURATION = 5000; // ms per slide

// ============================================================
// CAROUSEL COMPONENT
// ============================================================
function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(0);

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [current]);

  // Swipe support (mobile)
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const diff = touchStart - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
        } else {
          setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
        }
      }
    },
    [touchStart]
  );

  return (
    <div className="relative">
      {/* Image Container */}
      <div
        className="aspect-[3/4] rounded-2xl overflow-hidden border border-gold/15 shadow-[0_30px_60px_rgba(0,0,0,.5)] relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={HERO_SLIDES[current].src}
              alt={HERO_SLIDES[current].alt}
              fill
              className="object-cover brightness-90"
              style={{ objectPosition: HERO_SLIDES[current].objectPosition }}
              priority={current === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 inset-x-0 h-[40%] bg-gradient-to-t from-bg/70 to-transparent rounded-b-2xl z-[2]" />

        {/* Progress bar (auto-advance indicator) */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] z-[5]">
          <motion.div
            key={`progress-${current}`}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
            className="h-full bg-gradient-to-r from-gold-dark via-gold to-gold-light"
          />
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-3">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? "w-6 h-2 bg-gold"
                : "w-2 h-2 bg-white/15 hover:bg-white/25"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Float Card: Years Experience */}
      <GlassCard
        hover={false}
        className="!absolute -bottom-1 -left-3 !p-3 !rounded-xl z-[3] animate-float"
      >
        <div className="font-serif text-3xl text-gold-light leading-none">10+</div>
        <div className="text-[9px] tracking-[2px] uppercase text-txt-3 mt-1">
          Years Exp.
        </div>
      </GlassCard>

  
    </div>
  );
}

// ============================================================
// HERO SECTION
// ============================================================
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-5 lg:px-12">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1920&q=80"
          alt=""
          fill
          className="object-cover brightness-[.15] saturate-[.3] blur-[3px] scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/60 to-bg" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(200,165,90,.06), transparent 60%)",
          }}
        />
      </div>

      {/* Orbs */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gold/[.06] blur-[90px] -top-[10%] -right-[5%] animate-float z-[1]" />
      <div className="absolute w-[250px] h-[250px] rounded-full bg-mint/[.03] blur-[90px] bottom-[5%] -left-[5%] animate-float-slow z-[1]" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="relative z-[2] max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.15fr_.85fr] gap-10 lg:gap-16 items-center pt-28 lg:pt-36 pb-16"
      >
        {/* Carousel — shows first on mobile */}
        <motion.div
          variants={fadeUp}
          className="order-first lg:order-last max-w-[320px] mx-auto lg:ml-auto w-full"
        >
          <HeroCarousel />
        </motion.div>

        {/* Text Content */}
        <div className="text-center lg:text-left">
          <motion.div variants={fadeUp}>
            <Pill glow>
              🥇 University Gold Medalist · 🏆 Kiran Bedi Awardee · NariNutriCon
              2025
            </Pill>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-[clamp(32px,8vw,60px)] font-normal leading-[1.1] mt-5 mb-4"
          >
            You Deserve a Diet
            <br />
            That Actually <GradientText>Works</GradientText>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-base font-light text-txt-2 leading-relaxed max-w-[500px] mx-auto lg:mx-0 mb-5"
          >
            Award-winning nutritionist Dt. Nasreen Ara&apos;s plans that fit your
            life, not the other way around.
          </motion.p>

          {/* Award Badges */}
          <motion.div variants={fadeUp} className="space-y-3 mb-5">
            <div className="flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-gold/[.08] to-gold/[.02] border border-gold/20 border-pulse rounded-xl max-w-fit mx-auto lg:mx-0">
              <span className="text-2xl">🥇</span>
              <div>
                <div className="font-serif text-[14px] font-medium text-gold-light">
                  University Gold Medalist
                </div>
                <div className="text-[9px] tracking-[1.5px] uppercase text-txt-3">
                  Sambalpur University
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-gold/[.06] to-gold/[.02] border border-gold/15 rounded-xl max-w-fit mx-auto lg:mx-0">
              <span className="text-2xl">🏆</span>
              <div>
                <div className="font-serif text-[14px] font-medium text-gold-light">
                  Kiran Bedi Award Winner
                </div>
                <div className="text-[9px] tracking-[1.5px] uppercase text-txt-3">
                  Metabolic Nutrition & Weight Management
                </div>
              </div>
            </div>
          </motion.div>

          {/* Credential Tags */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center lg:justify-start gap-2 mb-7"
          >
            {CREDENTIALS.map((c) => (
              <Pill key={c}>{c}</Pill>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
          >
            <GoldButton href={SITE.whatsapp} full>
              Book Free Consultation →
            </GoldButton>
            <GoldButton href="#services" secondary full>
              Explore Services
            </GoldButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}