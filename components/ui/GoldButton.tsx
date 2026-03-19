"use client";
import { motion } from "framer-motion";

interface GoldButtonProps {
  children: React.ReactNode;
  href?: string;
  secondary?: boolean;
  full?: boolean;
}

export default function GoldButton({ children, href = "#", secondary = false, full = false }: GoldButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold no-underline transition-all duration-300 ${full ? "w-full" : ""}`;

  if (secondary) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        className={`${base} bg-transparent text-gold border border-gold/25 hover:bg-gold/[.08] hover:border-gold`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.a
      href={href}
      whileHover={{ y: -2, boxShadow: "0 8px 32px rgba(200,165,90,.35)" }}
      className={`${base} bg-gradient-to-r from-gold to-gold-dark text-bg border-none shadow-[0_4px_16px_rgba(200,165,90,.15)]`}
    >
      {children}
    </motion.a>
  );
}
