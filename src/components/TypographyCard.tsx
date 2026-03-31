type TypographyCardProps = {
  label: string;
  font: string;
};

export function TypographyCard({ label, font }: TypographyCardProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
      <p className="mb-2 text-xs uppercase tracking-[0.16em] text-white/50">{label}</p>
      <p className="text-lg text-white" style={{ fontFamily: `${font}, sans-serif` }}>
        {font}
      </p>
      <p className="mt-2 text-sm text-white/70" style={{ fontFamily: `${font}, sans-serif` }}>
        The quick brown fox jumps over the lazy dog.
      </p>
    </div>
  );
}
