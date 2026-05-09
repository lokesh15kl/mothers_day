export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-4 text-xs uppercase tracking-[0.45em] text-blush-200/70">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">{subtitle}</p>
    </div>
  );
}
