type PromptBoxProps = {
  value: string;
  onChange: (value: string) => void;
};

export function PromptBox({ value, onChange }: PromptBoxProps) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      rows={3}
      placeholder="Create a landing page for an AI finance app"
      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 shadow-[0_0_30px_rgba(139,92,246,0.08)] backdrop-blur-xl outline-none transition-all duration-300 focus:border-purple-400/70 focus:shadow-[0_0_30px_rgba(139,92,246,0.2)]"
    />
  );
}
