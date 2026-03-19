import { SITE } from "@/lib/constants";
import Reveal from "./ui/Reveal";
import Pill from "./ui/Pill";
import GradientText from "./ui/GradientText";
import GoldButton from "./ui/GoldButton";

export default function CTA() {
  return (
    <section className="py-28 lg:py-36 px-5 lg:px-12 text-center relative overflow-hidden bg-bg">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/[.05] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/[.03] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/[.02] rounded-full pointer-events-none" />

      <Reveal><Pill glow>✦ Take the First Step</Pill></Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-serif text-[clamp(28px,7vw,48px)] font-normal leading-tight mt-5 relative">
          Ready to <GradientText>Transform</GradientText><br />Your Health?
        </h2>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="text-txt-2 font-light leading-relaxed max-w-[440px] mx-auto mt-4 mb-7 text-[15px] relative">
          Your first consultation is free. No pressure, no judgment — just a conversation about your goals.
        </p>
      </Reveal>
      <Reveal delay={0.2}>
        <div className="flex flex-col sm:flex-row justify-center gap-3 relative">
          <GoldButton href={SITE.whatsapp}>WhatsApp Me Now →</GoldButton>
          <GoldButton href={`mailto:${SITE.email}`} secondary>Email Me</GoldButton>
        </div>
      </Reveal>
    </section>
  );
}
