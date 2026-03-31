type PaletteCardProps = {
  color: string;
};

export function PaletteCard({ color }: PaletteCardProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur-xl">
      <div className="mx-auto h-20 w-full rounded-lg border border-white/20" style={{ backgroundColor: color }} />
      <p className="mt-3 text-sm text-white/80">{color}</p>
    </div>
  );
}
