type SectionListProps = {
  sections: string[];
};

export function SectionList({ sections }: SectionListProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sections.map((section) => (
        <span
          key={section}
          className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-sm text-white/80"
        >
          {section}
        </span>
      ))}
    </div>
  );
}
