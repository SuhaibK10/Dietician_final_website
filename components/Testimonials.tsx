import { TESTIMONIALS } from "@/lib/constants";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import GlassCard from "./ui/GlassCard";

export default function Testimonials() {
  return (
    <section id="results" className="py-20 lg:py-28 px-5 lg:px-12 bg-bg">
      <SectionHeader
        tag="Client Testimonials"
        title='What My <span class="text-gradient">Patients</span> Say'
      />
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <GlassCard className="!p-7 relative">
              <span className="absolute top-2 left-4 font-serif text-5xl text-gold/15 leading-none">&ldquo;</span>
              <div className="text-gold text-[11px] tracking-[3px] mb-3">★★★★★</div>
              <p className="font-serif text-base font-light italic leading-relaxed mb-5 relative z-[1]">{t.quote}</p>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gold/10 border border-gold/15 flex items-center justify-center text-base">{t.flag}</div>
                <div>
                  <div className="text-[13px] font-medium">{t.name}</div>
                  <div className="text-[10px] text-txt-3 tracking-[1px] uppercase">{t.detail}</div>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
