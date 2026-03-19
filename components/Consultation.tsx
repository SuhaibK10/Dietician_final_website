import { SITE } from "@/lib/constants";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import GlassCard from "./ui/GlassCard";
import GoldButton from "./ui/GoldButton";

interface ConsultCardProps {
  tag: string;
  title: string;
  desc: string;
  features: string[];
  address?: string;
  href: string;
}

function ConsultCard({ tag, title, desc, features, address, href }: ConsultCardProps) {
  return (
    <GlassCard className="!p-0 overflow-hidden">
      {/* Header */}
      <div className="h-[140px] relative bg-gradient-to-br from-gold/[.05] to-bg flex items-end p-6">
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-medium tracking-wider text-gold bg-bg/70 backdrop-blur-sm border border-gold/20">
            {tag}
          </span>
        </div>
        <h3 className="font-serif text-[clamp(24px,5vw,30px)] font-normal">{title}</h3>
      </div>

      {/* Body */}
      <div className="p-6">
        <p className="text-sm text-txt-2 font-light leading-relaxed mb-4">{desc}</p>

        {features.map((f) => (
          <div key={f} className="flex items-center gap-2.5 py-2 text-[13px] text-txt-2 font-light border-b border-white/[.04] last:border-none">
            <span className="text-gold-dark text-[8px]">✦</span>{f}
          </div>
        ))}

        {address && (
          <div className="text-[13px] text-txt-3 italic mt-4 px-3.5 py-2.5 bg-gold/[.02] border-l-2 border-gold/20 rounded-r-lg leading-relaxed">
            📍 {address}
          </div>
        )}

        <div className="mt-5">
          <GoldButton href={href} full>Book {title} →</GoldButton>
        </div>
      </div>
    </GlassCard>
  );
}

export default function Consultation() {
  return (
    <section id="consult" className="py-20 lg:py-28 px-5 lg:px-12 bg-bg-2">
      <SectionHeader
        tag="Consult With Me"
        title='Choose How to <span class="text-gradient">Connect</span>'
      />
      <div className="max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Reveal>
          <ConsultCard
            tag="🌍 Available Worldwide"
            title="Online"
            desc="Video calls, WhatsApp follow-ups, and a fully digital experience."
            features={["Video via Zoom / Google Meet", "Meal plan within 48 hours", "Weekly WhatsApp check-ins", "Digital progress tracking", "12+ countries served"]}
            href={`https://wa.me/${SITE.phone}?text=Hi%20Nasreen,%20I'd%20like%20an%20online%20consultation`}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <ConsultCard
            tag="📍 In-Person · Noida"
            title="Clinic Visit"
            desc="Thorough face-to-face assessment with body composition analysis."
            features={["Detailed in-person assessment", "Body composition analysis", "Customized Indian meal plans", "Monthly follow-up visits", "Family & group consultations"]}
            address={SITE.address}
            href={`https://wa.me/${SITE.phone}?text=Hi%20Nasreen,%20I'd%20like%20a%20clinic%20visit`}
          />
        </Reveal>
      </div>
    </section>
  );
}
