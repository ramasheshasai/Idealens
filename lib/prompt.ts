export function buildPrompt(idea: string): string {
  return `You are an expert startup analyst with 20 years of experience.
Analyze this startup idea: "${idea}"

Respond ONLY with valid JSON in this exact format:
{
  "problem_statement": "what problem this solves",
  "target_audience": "who would use this",
  "competitors": [
    { "name": "Company", "description": "what they do", "weakness": "their gap" }
  ],
  "market_size": {
    "tam": "Total addressable market",
    "sam": "Serviceable market",
    "som": "Realistic capture"
  },
  "swot": {
    "strengths": ["..."],
    "weaknesses": ["..."],
    "opportunities": ["..."],
    "threats": ["..."]
  },
  "mvp_features": ["feature 1", "feature 2", "feature 3", "feature 4", "feature 5"],
  "go_to_market": "how to get first 100 users",
  "verdict": "Strong Idea / Needs Pivoting / Saturated Market",
  "score": 7.5,
  "one_line_summary": "one sentence punchy summary"
}`;
}
