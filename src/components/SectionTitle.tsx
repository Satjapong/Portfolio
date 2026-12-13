export function SectionTitle({
  index,
  title,
  subtitle,
  color = "bg-sun",
}: {
  index: string;
  title: string;
  subtitle: string;
  color?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-4">
      <span className={`pixel-box ${color} px-3 py-2 font-pixel text-xs`}>{index}</span>
      <div>
        <h2 className="font-pixel text-lg leading-relaxed sm:text-2xl">{title}</h2>
        <p className="mt-1 text-sm text-ink/70">{subtitle}</p>
      </div>
    </div>
  );
}
