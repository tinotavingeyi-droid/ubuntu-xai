import { eq } from "drizzle-orm";
import { db } from "./db";
import {
  models, benchmarks, languages, evaluationRuns,
  fairnessResults, fairnessRules, radarMetrics,
  type Model, type InsertModel,
  type Benchmark, type InsertBenchmark,
  type Language, type InsertLanguage,
  type EvaluationRun, type InsertEvaluationRun,
  type FairnessResult, type InsertFairnessResult,
  type FairnessRule, type InsertFairnessRule,
  type RadarMetric, type InsertRadarMetric,
} from "@shared/schema";

export interface IStorage {
  getModels(): Promise<Model[]>;
  getModel(id: number): Promise<Model | undefined>;
  createModel(model: InsertModel): Promise<Model>;

  getBenchmarks(): Promise<Benchmark[]>;
  getBenchmark(id: number): Promise<Benchmark | undefined>;
  createBenchmark(benchmark: InsertBenchmark): Promise<Benchmark>;

  getLanguages(): Promise<Language[]>;
  createLanguage(language: InsertLanguage): Promise<Language>;

  getEvaluationRuns(): Promise<EvaluationRun[]>;
  getEvaluationRun(id: number): Promise<EvaluationRun | undefined>;
  createEvaluationRun(run: InsertEvaluationRun): Promise<EvaluationRun>;

  getFairnessResults(runId: number): Promise<FairnessResult[]>;
  createFairnessResult(result: InsertFairnessResult): Promise<FairnessResult>;

  getFairnessRules(runId: number): Promise<FairnessRule[]>;
  createFairnessRule(rule: InsertFairnessRule): Promise<FairnessRule>;

  getRadarMetrics(runId: number): Promise<RadarMetric[]>;
  createRadarMetric(metric: InsertRadarMetric): Promise<RadarMetric>;
}

export class DatabaseStorage implements IStorage {
  async getModels(): Promise<Model[]> {
    return db.select().from(models);
  }

  async getModel(id: number): Promise<Model | undefined> {
    const [model] = await db.select().from(models).where(eq(models.id, id));
    return model;
  }

  async createModel(model: InsertModel): Promise<Model> {
    const [created] = await db.insert(models).values(model).returning();
    return created;
  }

  async getBenchmarks(): Promise<Benchmark[]> {
    return db.select().from(benchmarks);
  }

  async getBenchmark(id: number): Promise<Benchmark | undefined> {
    const [benchmark] = await db.select().from(benchmarks).where(eq(benchmarks.id, id));
    return benchmark;
  }

  async createBenchmark(benchmark: InsertBenchmark): Promise<Benchmark> {
    const [created] = await db.insert(benchmarks).values(benchmark).returning();
    return created;
  }

  async getLanguages(): Promise<Language[]> {
    return db.select().from(languages);
  }

  async createLanguage(language: InsertLanguage): Promise<Language> {
    const [created] = await db.insert(languages).values(language).returning();
    return created;
  }

  async getEvaluationRuns(): Promise<EvaluationRun[]> {
    return db.select().from(evaluationRuns);
  }

  async getEvaluationRun(id: number): Promise<EvaluationRun | undefined> {
    const [run] = await db.select().from(evaluationRuns).where(eq(evaluationRuns.id, id));
    return run;
  }

  async createEvaluationRun(run: InsertEvaluationRun): Promise<EvaluationRun> {
    const [created] = await db.insert(evaluationRuns).values(run).returning();
    return created;
  }

  async getFairnessResults(runId: number): Promise<FairnessResult[]> {
    return db.select().from(fairnessResults).where(eq(fairnessResults.runId, runId));
  }

  async createFairnessResult(result: InsertFairnessResult): Promise<FairnessResult> {
    const [created] = await db.insert(fairnessResults).values(result).returning();
    return created;
  }

  async getFairnessRules(runId: number): Promise<FairnessRule[]> {
    return db.select().from(fairnessRules).where(eq(fairnessRules.runId, runId));
  }

  async createFairnessRule(rule: InsertFairnessRule): Promise<FairnessRule> {
    const [created] = await db.insert(fairnessRules).values(rule).returning();
    return created;
  }

  async getRadarMetrics(runId: number): Promise<RadarMetric[]> {
    return db.select().from(radarMetrics).where(eq(radarMetrics.runId, runId));
  }

  async createRadarMetric(metric: InsertRadarMetric): Promise<RadarMetric> {
    const [created] = await db.insert(radarMetrics).values(metric).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
