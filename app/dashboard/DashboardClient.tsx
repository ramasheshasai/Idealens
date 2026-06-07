"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Trash2, ChevronRight, ClipboardList } from "lucide-react";

interface Validation {
  id: string;
  idea: string;
  score: number;
  verdict: string;
  createdAt: Date;
}

interface Props {
  validations: Validation[];
}

function VerdictBadge({ verdict }: { verdict: string }) {
  const map: Record<string, string> = {
    "Strong Idea": "bg-green-900/40 text-green-400",
    "Needs Pivoting": "bg-yellow-900/40 text-yellow-400",
    "Saturated Market": "bg-red-900/40 text-red-400",
  };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[verdict] ?? "bg-gray-800 text-gray-400"}`}>
      {verdict}
    </span>
  );
}

export default function DashboardClient({ validations }: Props) {
  const router = useRouter();
  const [items, setItems] = useState(validations);
  const [deleting, setDeleting] = useState<string | null>(null);

  async function handleDelete(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    setDeleting(id);
    try {
      const res = await fetch(`/api/validate/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setItems((prev) => prev.filter((v) => v.id !== id));
      toast.success("Validation deleted.");
    } catch {
      toast.error("Failed to delete. Try again.");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">My Validations</h1>
        <p className="text-gray-500 text-sm mt-1">{items.length} idea{items.length !== 1 ? "s" : ""} analyzed</p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
          <ClipboardList className="w-12 h-12 text-gray-700" />
          <p className="text-gray-500 text-lg font-medium">No validations yet</p>
          <p className="text-gray-600 text-sm">Head back to the home page and validate your first idea!</p>
          <button
            onClick={() => router.push("/")}
            className="mt-2 bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
          >
            Validate an Idea →
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((v) => (
            <div
              key={v.id}
              onClick={() => router.push(`/result/${v.id}`)}
              className="group flex items-center gap-4 bg-[#111111] border border-[#2a2a2a] hover:border-purple-800/60 rounded-xl px-5 py-4 cursor-pointer transition-all"
            >
              {/* Score */}
              <div className="w-12 h-12 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-sm">{v.score}</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{v.idea}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <VerdictBadge verdict={v.verdict} />
                  <span className="text-gray-600 text-xs">
                    {new Date(v.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={(e) => handleDelete(v.id, e)}
                  disabled={deleting === v.id}
                  className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-purple-400 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
