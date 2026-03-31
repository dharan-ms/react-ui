type CopySuggestionsProps = {
  heading: string;
  subtitle: string;
  cta: string;
};

export function CopySuggestions({ heading, subtitle, cta }: CopySuggestionsProps) {
  const items = [
    { title: "Heading", value: heading },
    { title: "Subtitle", value: subtitle },
    { title: "CTA Button", value: cta },
  ];

  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.16em] text-white/50">{item.title}</p>
          <p className="mt-2 text-sm text-white/85">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
