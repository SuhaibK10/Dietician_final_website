import Reveal from "./Reveal";
import Pill from "./Pill";

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ tag, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="max-w-[700px] mx-auto text-center mb-12 px-5">
      <Reveal><Pill glow>✦ {tag}</Pill></Reveal>
      <Reveal delay={0.08}>
        <h2
          className="font-serif text-[clamp(28px,6vw,44px)] font-normal leading-tight mt-4"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </Reveal>
      {subtitle && (
        <Reveal delay={0.15}>
          <p className="text-[15px] font-light text-txt-2 leading-relaxed mt-3">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
