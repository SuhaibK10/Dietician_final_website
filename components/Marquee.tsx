import { MARQUEE_ITEMS } from "@/lib/constants";

export default function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="overflow-hidden border-y border-white/[.04] py-3.5 bg-white/[.015]">
      <div className="marquee-track flex w-max animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-2 px-6 whitespace-nowrap font-serif text-[15px] font-light text-txt-3"
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
            <span className="text-gold-dark text-[6px] ml-4">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
