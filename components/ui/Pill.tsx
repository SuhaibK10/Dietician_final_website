interface PillProps {
  children: React.ReactNode;
  glow?: boolean;
}

export default function Pill({ children, glow = false }: PillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide
        ${glow
          ? "bg-gradient-to-r from-gold/15 to-gold/5 border border-gold/30 text-gold-light"
          : "bg-white/5 border border-white/[.08] text-txt-2"
        }`}
    >
      {children}
    </span>
  );
}
