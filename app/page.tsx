import Navbar from "@/components/Navbar";
import IdeaForm from "@/components/IdeaForm";
import { Eye, Zap, BarChart3, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      <main className="flex flex-col items-center justify-center px-4 pt-20 pb-32">
        {/* Badge */}
        <div className="flex items-center gap-2 bg-purple-950/50 border border-purple-800/50 text-purple-300 text-xs font-medium px-4 py-1.5 rounded-full mb-8">
          <Zap className="w-3 h-3" />
          Powered by Google Gemini AI
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center leading-tight max-w-3xl mb-5">
          Validate Your Startup{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
            Idea in 30 Seconds
          </span>
        </h1>

        <p className="text-gray-400 text-center text-base sm:text-lg max-w-xl mb-12 leading-relaxed">
          AI-powered analysis with competitors, market size, SWOT &amp; MVP roadmap.
          Get a full investor-grade breakdown instantly.
        </p>

        {/* Form */}
        <IdeaForm />

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-16">
          {[
            { icon: <BarChart3 className="w-4 h-4" />, label: "Market Size (TAM/SAM/SOM)" },
            { icon: <Shield className="w-4 h-4" />, label: "SWOT Analysis" },
            { icon: <Eye className="w-4 h-4" />, label: "Competitor Breakdown" },
            { icon: <Zap className="w-4 h-4" />, label: "MVP Roadmap" },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 bg-[#111111] border border-[#2a2a2a] text-gray-400 text-sm px-4 py-2 rounded-full"
            >
              <span className="text-purple-400">{icon}</span>
              {label}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
