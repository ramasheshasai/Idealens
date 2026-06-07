interface SwotData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

interface SwotGridProps {
  swot: SwotData;
}

const quadrants = [
  {
    key: "strengths" as const,
    label: "Strengths",
    bg: "bg-green-950/40",
    border: "border-green-800/50",
    text: "text-green-400",
    dot: "bg-green-500",
  },
  {
    key: "weaknesses" as const,
    label: "Weaknesses",
    bg: "bg-red-950/40",
    border: "border-red-800/50",
    text: "text-red-400",
    dot: "bg-red-500",
  },
  {
    key: "opportunities" as const,
    label: "Opportunities",
    bg: "bg-blue-950/40",
    border: "border-blue-800/50",
    text: "text-blue-400",
    dot: "bg-blue-500",
  },
  {
    key: "threats" as const,
    label: "Threats",
    bg: "bg-yellow-950/40",
    border: "border-yellow-800/50",
    text: "text-yellow-400",
    dot: "bg-yellow-500",
  },
];

export default function SwotGrid({ swot }: SwotGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {quadrants.map(({ key, label, bg, border, text, dot }) => (
        <div
          key={key}
          className={`${bg} border ${border} rounded-xl p-4 space-y-3`}
        >
          <h4 className={`font-semibold text-sm ${text} uppercase tracking-wider`}>
            {label}
          </h4>
          <ul className="space-y-2">
            {swot[key].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <span className={`w-1.5 h-1.5 rounded-full ${dot} mt-1.5 shrink-0`} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
