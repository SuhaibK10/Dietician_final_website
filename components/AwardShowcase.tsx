import Image from "next/image";
import { AWARD_META } from "@/lib/constants";
import Reveal from "./ui/Reveal";
import Pill from "./ui/Pill";
import GradientText from "./ui/GradientText";
import GlassCard from "./ui/GlassCard";

export default function AwardShowcase() {
  return (
    <section className="py-20 lg:py-28 px-5 lg:px-12 bg-bg-2 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/[.04] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 items-center text-center lg:text-left">
        {/* Plaque */}
        <Reveal direction="scale" className="mx-auto lg:mx-0">
          <div className="relative w-[200px] lg:w-[300px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-gold/10 rounded-full blur-[60px] pointer-events-none" />
            <div className="relative rounded-xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,.5)] border border-gold/15 border-pulse">
              <Image src="/images/award-plaque.jpg" alt="Kiran Bedi Award" width={300} height={300} className="w-full brightness-95 contrast-110" />
            </div>
          </div>
        </Reveal>

        {/* Info */}
        <div>
          <Reveal><Pill glow>✦ National Recognition</Pill></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif text-[clamp(24px,5vw,36px)] font-normal leading-tight mt-4">
              Kiran Bedi Award for <GradientText>Metabolic Nutrition</GradientText> & Weight Management
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-6">
              {AWARD_META.map((m) => (
                <GlassCard key={m.label} hover={false} className="!p-3 !rounded-xl text-left">
                  <div className="text-[10px] tracking-[2px] uppercase text-gold-light font-medium">{m.label}</div>
                  <div className="text-[13px] text-txt-2 mt-0.5">{m.value}</div>
                </GlassCard>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="text-[15px] text-txt-2 font-light leading-relaxed mt-5 max-w-[500px] mx-auto lg:mx-0">
              Recognized at India&apos;s premier <strong className="text-gold-light font-medium">Global Women&apos;s Health & Nutrition Congress</strong> for bold results in reversing metabolic dysfunction.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
