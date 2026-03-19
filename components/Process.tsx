import { PROCESS_STEPS } from "@/lib/constants";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import GlassCard from "./ui/GlassCard";

export default function Process() {
  return (
    <section className="py-20 lg:py-28 px-5 lg:px-12 bg-bg-2">
      <SectionHeader
        tag="The Journey"
        title='Four Steps to <span class="text-gradient">Better Health</span>'
      />
      <div className="max-w-[900px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
        {PROCESS_STEPS.map((s, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <GlassCard className="text-center !p-6">
              <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center mx-auto mb-4 font-serif text-xl text-gold bg-gold/[.05] hover:border-gold hover:bg-gold-glow hover:scale-105 transition-all duration-400">
                {s.num}
              </div>
              <h3 className="font-serif text-base mb-1.5">{s.title}</h3>
              <p className="text-[13px] text-txt-3 font-light leading-relaxed">{s.desc}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
