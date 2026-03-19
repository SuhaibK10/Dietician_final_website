"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

function ServiceCard({ title, desc, img, icon }: typeof SERVICES[number]) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 50px rgba(0,0,0,.3)" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white/[.02] border border-white/[.05] rounded-2xl overflow-hidden relative hover:border-gold/20 transition-colors"
    >
      <div className="svc-line" />

      {/* Image */}
      <div className="h-[160px] overflow-hidden relative">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover brightness-[.4] saturate-[.4] group-hover:brightness-[.55] group-hover:saturate-[.6] group-hover:scale-[1.08] transition-all duration-600"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent opacity-80" />
        {/* Icon badge */}
        <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-lg">
          {icon}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-serif text-lg group-hover:text-gold-light transition-colors">{title}</h3>
        <p className="text-[13px] text-txt-3 font-light leading-relaxed mt-2">{desc}</p>
        <span className="inline-block mt-3 text-xs text-gold-dark group-hover:text-gold group-hover:tracking-[3px] transition-all">→</span>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 px-5 lg:px-12 bg-bg">
      <SectionHeader
        tag="Fields of Expertise"
        title='What I Help <span class="text-gradient">You</span> With'
        subtitle="Real food plans for real conditions — built around your life, not a textbook."
      />
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SERVICES.map((s, i) => (
          <Reveal key={i} delay={(i % 4) * 0.06} direction="scale">
            <ServiceCard {...s} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
