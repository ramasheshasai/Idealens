import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildPrompt } from "./prompt";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function validateIdea(idea: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const prompt = buildPrompt(idea);

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("No valid JSON in Gemini response");

  return JSON.parse(jsonMatch[0]);
}
