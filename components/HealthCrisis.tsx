import { CRISIS_STATS } from "@/lib/constants";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import GlassCard from "./ui/GlassCard";

export default function HealthCrisis() {
  return (
    <section className="py-20 lg:py-28 px-5 lg:px-12 bg-bg">
      <SectionHeader
        tag="The Health Crisis Around Us"
        title='Your Body Is <span class="text-gradient">Keeping Score</span>'
        subtitle="Lifestyle diseases are rising — but most are preventable with the right diet and expert guidance."
      />
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {CRISIS_STATS.map((s, i) => (
          <Reveal key={i} delay={i * 0.06} direction="scale">
            <GlassCard>
              <div className="text-3xl mb-3">{s.emoji}</div>
              <div className="font-serif text-3xl text-gold mb-1.5">{s.stat}</div>
              <p className="text-[13px] text-txt-3 font-light leading-relaxed">{s.text}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
