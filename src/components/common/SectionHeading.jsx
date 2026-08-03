export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', arabicEyebrow }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';
  return (
    <div className={`flex flex-col ${alignment} gap-3 mb-10`}>
      {eyebrow && (
        <span className="flex items-center gap-3 text-gold-deep text-xs md:text-sm tracking-[0.25em] uppercase font-semibold font-body">
          <span className="w-6 h-px bg-gold-deep/60" />
          {eyebrow}
          {arabicEyebrow && <span className="font-arabic-ui text-base normal-case tracking-normal text-brown/70">{arabicEyebrow}</span>}
          <span className="w-6 h-px bg-gold-deep/60" />
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-semibold text-brown leading-tight">{title}</h2>
      {subtitle && <p className="max-w-2xl text-brown/70 text-base md:text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}
