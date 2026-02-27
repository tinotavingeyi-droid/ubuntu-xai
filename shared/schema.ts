import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const models = pgTable("models", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  provider: text("provider").notNull(),
  parameters: text("parameters"),
  type: text("type").notNull(),
  culturalAlignment: real("cultural_alignment").notNull(),
  biasScore: real("bias_score").notNull(),
});

export const benchmarks = pgTable("benchmarks", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  sampleCount: integer("sample_count").notNull(),
  features: text("features").array().notNull(),
  recommended: integer("recommended").default(0),
});

export const languages = pgTable("languages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
});

export const evaluationRuns = pgTable("evaluation_runs", {
  id: serial("id").primaryKey(),
  benchmarkId: integer("benchmark_id").notNull(),
  primaryModelId: integer("primary_model_id").notNull(),
  comparisonModelId: integer("comparison_model_id"),
  languageIds: integer("language_ids").array().notNull(),
  promptTemplate: text("prompt_template").notNull(),
  totalSamples: integer("total_samples").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const fairnessResults = pgTable("fairness_results", {
  id: serial("id").primaryKey(),
  runId: integer("run_id").notNull(),
  modelId: integer("model_id").notNull(),
  demographicParity: real("demographic_parity").notNull(),
  equalizedOdds: real("equalized_odds").notNull(),
  overallScore: real("overall_score").notNull(),
  scoreLabel: text("score_label").notNull(),
});

export const fairnessRules = pgTable("fairness_rules", {
  id: serial("id").primaryKey(),
  runId: integer("run_id").notNull(),
  modelId: integer("model_id").notNull(),
  rule: text("rule").notNull(),
  support: integer("support").notNull(),
  parity: real("parity").notNull(),
  status: text("status").notNull(),
});

export const radarMetrics = pgTable("radar_metrics", {
  id: serial("id").primaryKey(),
  runId: integer("run_id").notNull(),
  subject: text("subject").notNull(),
  primaryValue: real("primary_value").notNull(),
  comparisonValue: real("comparison_value").notNull(),
});

export const insertModelSchema = createInsertSchema(models).omit({ id: true });
export const insertBenchmarkSchema = createInsertSchema(benchmarks).omit({ id: true });
export const insertLanguageSchema = createInsertSchema(languages).omit({ id: true });
export const insertEvaluationRunSchema = createInsertSchema(evaluationRuns).omit({ id: true, createdAt: true });
export const insertFairnessResultSchema = createInsertSchema(fairnessResults).omit({ id: true });
export const insertFairnessRuleSchema = createInsertSchema(fairnessRules).omit({ id: true });
export const insertRadarMetricSchema = createInsertSchema(radarMetrics).omit({ id: true });

export type InsertModel = z.infer<typeof insertModelSchema>;
export type Model = typeof models.$inferSelect;
export type InsertBenchmark = z.infer<typeof insertBenchmarkSchema>;
export type Benchmark = typeof benchmarks.$inferSelect;
export type InsertLanguage = z.infer<typeof insertLanguageSchema>;
export type Language = typeof languages.$inferSelect;
export type InsertEvaluationRun = z.infer<typeof insertEvaluationRunSchema>;
export type EvaluationRun = typeof evaluationRuns.$inferSelect;
export type InsertFairnessResult = z.infer<typeof insertFairnessResultSchema>;
export type FairnessResult = typeof fairnessResults.$inferSelect;
export type InsertFairnessRule = z.infer<typeof insertFairnessRuleSchema>;
export type FairnessRule = typeof fairnessRules.$inferSelect;
export type InsertRadarMetric = z.infer<typeof insertRadarMetricSchema>;
export type RadarMetric = typeof radarMetrics.$inferSelect;
