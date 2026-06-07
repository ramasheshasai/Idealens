interface Competitor {
  name: string;
  description: string;
  weakness: string;
}

interface CompetitorTableProps {
  competitors: Competitor[];
}

export default function CompetitorTable({ competitors }: CompetitorTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[#2a2a2a]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#2a2a2a] bg-[#111111]">
            <th className="text-left px-4 py-3 text-gray-400 font-medium">Company</th>
            <th className="text-left px-4 py-3 text-gray-400 font-medium">What They Do</th>
            <th className="text-left px-4 py-3 text-gray-400 font-medium">Their Gap</th>
          </tr>
        </thead>
        <tbody>
          {competitors.map((c, i) => (
            <tr
              key={i}
              className="border-b border-[#1a1a1a] last:border-0 hover:bg-white/[0.02] transition-colors"
            >
              <td className="px-4 py-3 font-medium text-white">{c.name}</td>
              <td className="px-4 py-3 text-gray-400">{c.description}</td>
              <td className="px-4 py-3 text-purple-400">{c.weakness}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
