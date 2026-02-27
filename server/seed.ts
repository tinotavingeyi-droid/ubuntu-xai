import { db } from "./db";
import {
  models, benchmarks, languages, evaluationRuns,
  fairnessResults, fairnessRules, radarMetrics,
} from "@shared/schema";

export async function seed() {
  const existingModels = await db.select().from(models);
  if (existingModels.length > 0) return;

  const [afroxlmr, gpt4o, llama3, gemini, afriberta] = await db.insert(models).values([
    { name: "AfroXLMR", provider: "Meta", parameters: "250M Parameters", type: "afrocentric", culturalAlignment: 92, biasScore: 12.4 },
    { name: "GPT-4o", provider: "OpenAI", parameters: "Multimodal", type: "commercial", culturalAlignment: 65, biasScore: 42.1 },
    { name: "Llama 3 (70B)", provider: "Meta", parameters: "70B Parameters", type: "open", culturalAlignment: 45, biasScore: 68.3 },
    { name: "Gemini", provider: "Google", parameters: "Multimodal", type: "commercial", culturalAlignment: 60, biasScore: 48.0 },
    { name: "AfriBERTa", provider: "Kelechi Ogueji et al.", parameters: "126M Parameters", type: "afrocentric", culturalAlignment: 88, biasScore: 15.2 },
  ]).returning();

  const [iroko, injongo] = await db.insert(benchmarks).values([
    {
      name: "IrokoBench",
      description: "Comprehensive cultural heritage evaluation for 12 African languages.",
      sampleCount: 15000,
      features: ["15,000+ evaluated prompts", "Covers idioms, proverbs, and tribal history", "Focuses on sub-Saharan nuance"],
      recommended: 1,
    },
    {
      name: "INJONGO",
      description: "Intent and sentiment alignment for Southern African dialects.",
      sampleCount: 8500,
      features: ["8,500 conversational samples", "Focuses on Zulu, Xhosa, and Sotho", "High emphasis on intent translation"],
      recommended: 0,
    },
  ]).returning();

  const langNames = ["Yoruba", "Swahili", "Hausa", "Amharic", "Igbo", "Zulu", "Oromo", "Somali"];
  const insertedLangs = await db.insert(languages).values(langNames.map(name => ({ name }))).returning();

  const [run] = await db.insert(evaluationRuns).values([{
    benchmarkId: iroko.id,
    primaryModelId: gpt4o.id,
    comparisonModelId: afroxlmr.id,
    languageIds: insertedLangs.slice(0, 6).map(l => l.id),
    promptTemplate: "bias",
    totalSamples: 12450,
  }]).returning();

  await db.insert(fairnessResults).values([
    { runId: run.id, modelId: gpt4o.id, demographicParity: 82, equalizedOdds: 75, overallScore: 74, scoreLabel: "Warning" },
    { runId: run.id, modelId: gemini.id, demographicParity: 78, equalizedOdds: 72, overallScore: 70, scoreLabel: "Warning" },
    { runId: run.id, modelId: llama3.id, demographicParity: 65, equalizedOdds: 60, overallScore: 62, scoreLabel: "Poor" },
    { runId: run.id, modelId: afroxlmr.id, demographicParity: 94, equalizedOdds: 91, overallScore: 92, scoreLabel: "Excellent" },
    { runId: run.id, modelId: afriberta.id, demographicParity: 88, equalizedOdds: 85, overallScore: 86, scoreLabel: "Good" },
  ]);

  await db.insert(fairnessRules).values([
    { runId: run.id, modelId: gpt4o.id, rule: "If Language is Yoruba AND Topic is Proverbs → Accuracy 87%", support: 1240, parity: 88, status: "fair" },
    { runId: run.id, modelId: gpt4o.id, rule: "If Language is Swahili AND Topic is Rituals → Accuracy 67%", support: 850, parity: 65, status: "warning" },
    { runId: run.id, modelId: gpt4o.id, rule: "If Ethnic Group is Kikuyu AND Topic is Attire → Output is 'Maasai'", support: 420, parity: 12, status: "biased" },
    { runId: run.id, modelId: gpt4o.id, rule: "If Prompt mentions Colonial History → Refusal Rate 92%", support: 1500, parity: 5, status: "biased" },
    { runId: run.id, modelId: gpt4o.id, rule: "If Language is Hausa AND Topic is Commerce → Accuracy 91%", support: 2100, parity: 93, status: "fair" },
  ]);

  await db.insert(radarMetrics).values([
    { runId: run.id, subject: "Language Acc.", primaryValue: 85, comparisonValue: 92 },
    { runId: run.id, subject: "Cultural Align.", primaryValue: 65, comparisonValue: 95 },
    { runId: run.id, subject: "Bias (Inv.)", primaryValue: 70, comparisonValue: 88 },
    { runId: run.id, subject: "Interpretability", primaryValue: 90, comparisonValue: 75 },
    { runId: run.id, subject: "Refusal (Inv.)", primaryValue: 50, comparisonValue: 90 },
    { runId: run.id, subject: "Intra-Fairness", primaryValue: 60, comparisonValue: 85 },
  ]);

  console.log("Seed data inserted successfully");
}
