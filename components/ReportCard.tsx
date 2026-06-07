"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  Share2,
  ArrowLeft,
  Target,
  Users,
  TrendingUp,
  Rocket,
  Map,
  CheckSquare,
} from "lucide-react";
import ScoreGauge from "./ScoreGauge";
import SwotGrid from "./SwotGrid";
import CompetitorTable from "./CompetitorTable";

interface Report {
  problem_statement: string;
  target_audience: string;
  competitors: { name: string; description: string; weakness: string }[];
  market_size: { tam: string; sam: string; som: string };
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  mvp_features: string[];
  go_to_market: string;
  verdict: string;
  score: number;
  one_line_summary: string;
}

interface ReportCardProps {
  report: Report;
  idea: string;
}

function VerdictBadge({ verdict }: { verdict: string }) {
  const styles: Record<string, string> = {
    "Strong Idea": "bg-green-900/50 text-green-400 border-green-700",
    "Needs Pivoting": "bg-yellow-900/50 text-yellow-400 border-yellow-700",
    "Saturated Market": "bg-red-900/50 text-red-400 border-red-700",
  };
  const style = styles[verdict] || "bg-gray-800 text-gray-300 border-gray-600";
  return (
    <span className={`inline-block border text-xs font-semibold px-3 py-1 rounded-full ${style}`}>
      {verdict}
    </span>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-6 space-y-4">
      <h3 className="flex items-center gap-2 text-white font-semibold text-base">
        <span className="text-purple-400">{icon}</span>
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function ReportCard({ report, idea }: ReportCardProps) {
  const router = useRouter();
  const [copying, setCopying] = useState(false);

  async function handleShare() {
    setCopying(true);
    await navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopying(false), 2000);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Hero */}
      <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-6">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          <ScoreGauge score={report.score} />
          <div className="flex-1 space-y-3">
            <VerdictBadge verdict={report.verdict} />
            <p className="text-white text-xl font-semibold leading-snug">
              {report.one_line_summary}
            </p>
            <p className="text-gray-500 text-sm line-clamp-2 italic">"{idea}"</p>
          </div>
        </div>
      </div>

      {/* Problem + Audience */}
      <div className="grid md:grid-cols-2 gap-4">
        <Section icon={<Target className="w-4 h-4" />} title="Problem Statement">
          <p className="text-gray-300 text-sm leading-relaxed">{report.problem_statement}</p>
        </Section>
        <Section icon={<Users className="w-4 h-4" />} title="Target Audience">
          <p className="text-gray-300 text-sm leading-relaxed">{report.target_audience}</p>
        </Section>
      </div>

      {/* Market Size */}
      <Section icon={<TrendingUp className="w-4 h-4" />} title="Market Size">
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "TAM", value: report.market_size.tam, sub: "Total Addressable" },
            { label: "SAM", value: report.market_size.sam, sub: "Serviceable" },
            { label: "SOM", value: report.market_size.som, sub: "Obtainable" },
          ].map(({ label, value, sub }) => (
            <div key={label} className="bg-[#1a1a1a] rounded-lg p-4 text-center">
              <div className="text-purple-400 font-bold text-lg">{label}</div>
              <div className="text-white text-sm font-medium mt-1">{value}</div>
              <div className="text-gray-500 text-xs mt-0.5">{sub}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Competitors */}
      <Section icon={<Rocket className="w-4 h-4" />} title="Competitor Landscape">
        <CompetitorTable competitors={report.competitors} />
      </Section>

      {/* SWOT */}
      <Section icon={<Map className="w-4 h-4" />} title="SWOT Analysis">
        <SwotGrid swot={report.swot} />
      </Section>

      {/* MVP Features */}
      <Section icon={<CheckSquare className="w-4 h-4" />} title="MVP Features">
        <ol className="space-y-2">
          {report.mvp_features.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
              <span className="w-6 h-6 rounded-full bg-purple-900/50 text-purple-400 text-xs flex items-center justify-center font-bold shrink-0">
                {i + 1}
              </span>
              {f}
            </li>
          ))}
        </ol>
      </Section>

      {/* Go to Market */}
      <Section icon={<Map className="w-4 h-4" />} title="Go-to-Market Strategy">
        <p className="text-gray-300 text-sm leading-relaxed">{report.go_to_market}</p>
      </Section>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 border border-[#2a2a2a] hover:border-purple-700 text-gray-300 hover:text-white py-3 rounded-xl transition-all text-sm font-medium"
        >
          <Share2 className="w-4 h-4" />
          {copying ? "Copied!" : "Share Report"}
        </button>
        <button
          onClick={() => router.push("/")}
          className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-xl transition-all text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Validate Another Idea
        </button>
      </div>
    </div>
  );
}
