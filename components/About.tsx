import Image from "next/image";
import Reveal from "./ui/Reveal";
import Pill from "./ui/Pill";
import GradientText from "./ui/GradientText";
import GlassCard from "./ui/GlassCard";

export default function About() {
  const stats = [
    { n: "97%+", l: "Outcomes" },
    { n: "14+", l: "Specializations" },
    { n: "4.9★", l: "Rating" },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 px-5 lg:px-12 bg-bg-2">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        {/* Image */}
        <Reveal direction="left" className="order-first">
          <div className="relative max-w-[500px] mx-auto w-full">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/[.06] relative">
              <Image src="/images/workshop.webp" alt="Nasreen Ara consulting" fill className="object-cover brightness-[.75] saturate-[.7] hover:brightness-[.85] hover:scale-[1.03] transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-2 to-transparent opacity-60" />
            </div>
            <div className="hidden lg:block absolute -bottom-4 -left-4 w-[160px] h-[190px] rounded-lg overflow-hidden border-[3px] border-bg-2 z-[3] shadow-[0_15px_40px_rgba(0,0,0,.4)]">
              <Image src="/images/award-ceremony.jpg" alt="Award ceremony" fill className="object-cover brightness-[.85]" />
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div className="text-center lg:text-left">
          <Reveal><Pill glow>✦ About</Pill></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif text-[clamp(28px,6vw,44px)] font-normal leading-tight mt-4">
              Nourishment, <GradientText>Not Deprivation</GradientText>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <blockquote className="font-serif text-[clamp(18px,4vw,22px)] font-light italic text-gold-light leading-relaxed my-6 max-w-[500px] mx-auto lg:mx-0 pl-5 border-l-2 border-gold/30 text-left">
              &ldquo;Eating well isn&apos;t a luxury. It&apos;s something every body deserves.&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-[15px] text-txt-2 font-light leading-relaxed max-w-[550px] mx-auto lg:mx-0 mb-3">
              Gold Medalist for PG in Home Science (Food & Nutrition) and M.Phil Topper from Sambalpur University. Kiran Bedi Awardee. 10+ years at VLCC & HealthifyMe — serving 12+ countries.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-[15px] text-txt-2 font-light leading-relaxed max-w-[550px] mx-auto lg:mx-0">
              My approach is rooted in understanding your lifestyle, your culture, and your body — then building a plan that fits your real life. No fad diets. No shame. Just science and compassion.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="grid grid-cols-3 gap-3 mt-8 max-w-[500px] mx-auto lg:mx-0">
              {stats.map((s) => (
                <GlassCard key={s.l} hover={false} className="!p-4 !rounded-xl text-center">
                  <div className="font-serif text-3xl text-gold leading-none">{s.n}</div>
                  <div className="text-[10px] tracking-[1.5px] uppercase text-txt-3 mt-1.5">{s.l}</div>
                </GlassCard>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
