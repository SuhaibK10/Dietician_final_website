import { SITE } from "@/lib/constants";

export default function Footer() {
  const cols = [
    { h: "Services", items: [{ t: "Weight Loss", href: "#services" }, { t: "PCOS / PCOD", href: "#services" }, { t: "Diabetes", href: "#services" }, { t: "Thyroid", href: "#services" }] },
    { h: "Quick Links", items: [{ t: "About", href: "#about" }, { t: "Results", href: "#results" }, { t: "Consult", href: "#consult" }, { t: "Free Meal Plan", href: SITE.whatsapp }] },
    { h: "Contact", items: [{ t: SITE.email, href: `mailto:${SITE.email}` }, { t: "+91 70218 67184", href: `tel:${SITE.phone}` }, { t: "Sector 137, Noida", href: "#consult" }] },
  ];

  return (
    <footer className="pt-12 pb-6 px-5 lg:px-12 border-t border-white/[.04] bg-bg-2">
      <div className="max-w-[1000px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="col-span-2 lg:col-span-1">
          <div className="font-serif text-xl text-gold-light mb-2">{SITE.name}</div>
          <p className="text-[13px] text-txt-3 font-light leading-relaxed">Kiran Bedi Awardee & University Gold Medalist. 10+ years across 12+ countries.</p>
        </div>
        {cols.map((col) => (
          <div key={col.h}>
            <h4 className="text-[10px] tracking-[2.5px] uppercase text-txt-3 mb-3.5">{col.h}</h4>
            {col.items.map((item) => (
              <a key={item.t} href={item.href} className="block text-[13px] text-txt-2 font-light mb-2 no-underline hover:text-gold hover:pl-0.5 transition-all">
                {item.t}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="max-w-[1000px] mx-auto mt-8 pt-4 border-t border-white/[.04] flex flex-col sm:flex-row justify-between text-[11px] text-txt-3 gap-2">
        <span>© 2025 {SITE.name}. All rights reserved.</span>
        <span>Disclaimer · Privacy · Terms</span>
      </div>
    </footer>
  );
}
