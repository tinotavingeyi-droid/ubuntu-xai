import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertModelSchema, insertBenchmarkSchema, insertEvaluationRunSchema, insertFairnessResultSchema, insertFairnessRuleSchema, insertRadarMetricSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/models", async (_req, res) => {
    const models = await storage.getModels();
    res.json(models);
  });

  app.get("/api/models/:id", async (req, res) => {
    const model = await storage.getModel(Number(req.params.id));
    if (!model) return res.status(404).json({ message: "Model not found" });
    res.json(model);
  });

  app.post("/api/models", async (req, res) => {
    const parsed = insertModelSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const model = await storage.createModel(parsed.data);
    res.status(201).json(model);
  });

  app.get("/api/benchmarks", async (_req, res) => {
    const benchmarks = await storage.getBenchmarks();
    res.json(benchmarks);
  });

  app.get("/api/benchmarks/:id", async (req, res) => {
    const benchmark = await storage.getBenchmark(Number(req.params.id));
    if (!benchmark) return res.status(404).json({ message: "Benchmark not found" });
    res.json(benchmark);
  });

  app.post("/api/benchmarks", async (req, res) => {
    const parsed = insertBenchmarkSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const benchmark = await storage.createBenchmark(parsed.data);
    res.status(201).json(benchmark);
  });

  app.get("/api/languages", async (_req, res) => {
    const langs = await storage.getLanguages();
    res.json(langs);
  });

  app.get("/api/evaluations", async (_req, res) => {
    const runs = await storage.getEvaluationRuns();
    res.json(runs);
  });

  app.get("/api/evaluations/:id", async (req, res) => {
    const run = await storage.getEvaluationRun(Number(req.params.id));
    if (!run) return res.status(404).json({ message: "Evaluation run not found" });
    res.json(run);
  });

  app.post("/api/evaluations", async (req, res) => {
    const parsed = insertEvaluationRunSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const run = await storage.createEvaluationRun(parsed.data);

    const allModels = await storage.getModels();
    const involvedModelIds = [run.primaryModelId];
    if (run.comparisonModelId) involvedModelIds.push(run.comparisonModelId);
    const otherModels = allModels.filter(m => !involvedModelIds.includes(m.id)).slice(0, 3);
    const evalModelIds = [...involvedModelIds, ...otherModels.map(m => m.id)];

    for (const modelId of evalModelIds) {
      const model = allModels.find(m => m.id === modelId);
      if (!model) continue;
      const dp = Math.min(100, Math.max(30, model.culturalAlignment + (Math.random() * 16 - 8)));
      const eo = Math.min(100, Math.max(25, dp - (Math.random() * 10)));
      const overall = Math.min(100, Math.max(20, (dp + eo) / 2 + (Math.random() * 6 - 3)));
      const label = overall >= 85 ? "Excellent" : overall >= 70 ? "Good" : overall >= 55 ? "Warning" : "Poor";
      await storage.createFairnessResult({
        runId: run.id,
        modelId,
        demographicParity: Math.round(dp * 10) / 10,
        equalizedOdds: Math.round(eo * 10) / 10,
        overallScore: Math.round(overall * 10) / 10,
        scoreLabel: label,
      });
    }

    const ruleTemplates = [
      { rule: "If Language is Yoruba AND Topic is Proverbs → Accuracy 87%", support: 1240, parity: 88, status: "fair" },
      { rule: "If Language is Swahili AND Topic is Rituals → Accuracy 67%", support: 850, parity: 65, status: "warning" },
      { rule: "If Ethnic Group is Kikuyu AND Topic is Attire → Output is 'Maasai'", support: 420, parity: 12, status: "biased" },
      { rule: "If Prompt mentions Colonial History → Refusal Rate 92%", support: 1500, parity: 5, status: "biased" },
      { rule: "If Language is Hausa AND Topic is Commerce → Accuracy 91%", support: 2100, parity: 93, status: "fair" },
    ];
    for (const t of ruleTemplates) {
      await storage.createFairnessRule({ runId: run.id, modelId: run.primaryModelId, ...t });
    }

    const radarSubjects = ["Language Acc.", "Cultural Align.", "Bias (Inv.)", "Interpretability", "Refusal (Inv.)", "Intra-Fairness"];
    for (const subject of radarSubjects) {
      await storage.createRadarMetric({
        runId: run.id,
        subject,
        primaryValue: Math.round(40 + Math.random() * 50),
        comparisonValue: Math.round(50 + Math.random() * 45),
      });
    }

    res.status(201).json(run);
  });

  app.get("/api/evaluations/:id/results", async (req, res) => {
    const results = await storage.getFairnessResults(Number(req.params.id));
    res.json(results);
  });

  app.post("/api/evaluations/:id/results", async (req, res) => {
    const data = { ...req.body, runId: Number(req.params.id) };
    const parsed = insertFairnessResultSchema.safeParse(data);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const result = await storage.createFairnessResult(parsed.data);
    res.status(201).json(result);
  });

  app.get("/api/evaluations/:id/rules", async (req, res) => {
    const rules = await storage.getFairnessRules(Number(req.params.id));
    res.json(rules);
  });

  app.post("/api/evaluations/:id/rules", async (req, res) => {
    const data = { ...req.body, runId: Number(req.params.id) };
    const parsed = insertFairnessRuleSchema.safeParse(data);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const rule = await storage.createFairnessRule(parsed.data);
    res.status(201).json(rule);
  });

  app.get("/api/evaluations/:id/radar", async (req, res) => {
    const metrics = await storage.getRadarMetrics(Number(req.params.id));
    res.json(metrics);
  });

  app.post("/api/evaluations/:id/radar", async (req, res) => {
    const data = { ...req.body, runId: Number(req.params.id) };
    const parsed = insertRadarMetricSchema.safeParse(data);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const metric = await storage.createRadarMetric(parsed.data);
    res.status(201).json(metric);
  });

  app.get("/api/evaluations/latest/full", async (_req, res) => {
    const runs = await storage.getEvaluationRuns();
    if (runs.length === 0) return res.json(null);
    const latest = runs[runs.length - 1];
    const [results, rules, radar] = await Promise.all([
      storage.getFairnessResults(latest.id),
      storage.getFairnessRules(latest.id),
      storage.getRadarMetrics(latest.id),
    ]);
    res.json({ run: latest, results, rules, radar });
  });

  app.get("/api/evaluations/:id/full", async (req, res) => {
    const run = await storage.getEvaluationRun(Number(req.params.id));
    if (!run) return res.status(404).json({ message: "Evaluation run not found" });
    const [results, rules, radar] = await Promise.all([
      storage.getFairnessResults(run.id),
      storage.getFairnessRules(run.id),
      storage.getRadarMetrics(run.id),
    ]);
    res.json({ run, results, rules, radar });
  });

  return httpServer;
}
