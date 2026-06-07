"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

const EXAMPLE_IDEAS = [
  "An app that uses AI to help remote teams build better culture through daily micro-activities",
  "A marketplace connecting local farmers directly with restaurants for fresh produce delivery",
  "A browser extension that auto-summarizes long email threads using AI",
];

export default function IdeaForm() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (idea.trim().length < 10) {
      toast.error("Please describe your idea in at least 10 characters.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      router.push(`/result/${data.id}`);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to validate. Try again.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your startup idea in a few sentences..."
            rows={5}
            className="w-full bg-[#111111] border border-[#2a2a2a] rounded-xl px-5 py-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:border-purple-500 transition-colors text-base leading-relaxed"
            disabled={loading}
          />
          <div className="absolute bottom-3 right-4 text-xs text-gray-600">
            {idea.length} chars
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || idea.trim().length < 10}
          className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-base"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing your idea...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Validate Now →
            </>
          )}
        </button>
      </form>

      <div className="mt-6">
        <p className="text-xs text-gray-500 mb-3 text-center">Try an example:</p>
        <div className="flex flex-col gap-2">
          {EXAMPLE_IDEAS.map((ex, i) => (
            <button
              key={i}
              onClick={() => setIdea(ex)}
              disabled={loading}
              className="text-left text-xs text-gray-400 hover:text-purple-300 bg-[#111111] hover:bg-[#1a1a1a] border border-[#2a2a2a] hover:border-purple-800 rounded-lg px-4 py-2.5 transition-all duration-150 disabled:opacity-50"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
