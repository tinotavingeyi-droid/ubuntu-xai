import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearch } from "wouter";
import logo from "@assets/African_AI_Heritage_Labs_logo_1771588753036.png";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Legend, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";
import { 
  AlertTriangle, 
  CheckCircle2, 
  Download, 
  Filter, 
  Info, 
  Layers, 
  Settings2, 
  ShieldAlert, 
  UserCircle,
  Loader2
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import type { Model, FairnessResult, FairnessRule, RadarMetric, EvaluationRun, Language, Benchmark } from "@shared/schema";

type FullEvaluation = {
  run: EvaluationRun;
  results: FairnessResult[];
  rules: FairnessRule[];
  radar: RadarMetric[];
} | null;

export default function Dashboard() {
  const search = useSearch();
  const runId = new URLSearchParams(search).get("run");
  const evalEndpoint = runId ? `/api/evaluations/${runId}/full` : "/api/evaluations/latest/full";
  const { data: evaluation, isLoading: evalLoading } = useQuery<FullEvaluation>({ queryKey: [evalEndpoint] });
  const { data: allModels } = useQuery<Model[]>({ queryKey: ["/api/models"] });
  const { data: allLanguages } = useQuery<Language[]>({ queryKey: ["/api/languages"] });
  const { data: allBenchmarks } = useQuery<Benchmark[]>({ queryKey: ["/api/benchmarks"] });

  const modelsMap = new Map((allModels || []).map(m => [m.id, m]));

  const fairnessChartData = (evaluation?.results || []).map(r => ({
    name: modelsMap.get(r.modelId)?.name || `Model ${r.modelId}`,
    demographicParity: r.demographicParity,
    equalizedOdds: r.equalizedOdds,
    type: modelsMap.get(r.modelId)?.type || "unknown",
  }));

  const scoreResults = (evaluation?.results || [])
    .sort((a, b) => b.overallScore - a.overallScore)
    .slice(0, 3);

  const radarChartData = (evaluation?.radar || []).map(r => ({
    subject: r.subject,
    A: r.primaryValue,
    B: r.comparisonValue,
    fullMark: 100,
  }));

  const primaryModel = evaluation?.run ? modelsMap.get(evaluation.run.primaryModelId) : null;
  const comparisonModel = evaluation?.run?.comparisonModelId ? modelsMap.get(evaluation.run.comparisonModelId) : null;
  const selectedBenchmark = evaluation?.run ? allBenchmarks?.find(b => b.id === evaluation.run.benchmarkId) : null;

  const bestResult = scoreResults[0];
  const bestModel = bestResult ? modelsMap.get(bestResult.modelId) : null;
  const biasedRuleCount = (evaluation?.rules || []).filter(r => r.status === "biased" || r.status === "warning").length;

  const scoreLabelColor = (label: string) => {
    if (label === "Excellent") return { badge: "text-emerald-600 border-emerald-200 bg-emerald-50", bar: "bg-emerald-500" };
    if (label === "Good") return { badge: "text-blue-600 border-blue-200 bg-blue-50", bar: "bg-blue-500" };
    if (label === "Warning") return { badge: "text-orange-600 border-orange-200 bg-orange-50", bar: "bg-orange-500" };
    return { badge: "text-red-600 border-red-200 bg-red-50", bar: "bg-red-500" };
  };

  if (evalLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="sticky top-0 z-30 w-full border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer">
                <img src={logo} alt="UBUNTU-XAI Logo" className="h-10 w-10 object-contain" data-testid="img-logo" />
                <span className="font-serif font-bold text-xl tracking-tight text-primary">UBUNTU-XAI</span>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
              <Link href="/benchmark"><Button variant="ghost" className="text-muted-foreground hover:text-primary" data-testid="link-benchmark">Benchmark</Button></Link>
              <Link href="/models"><Button variant="ghost" className="text-muted-foreground hover:text-primary" data-testid="link-models">Models</Button></Link>
              <Button variant="ghost" className="text-primary bg-primary/5">Results</Button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/presentation">
              <Button variant="outline" size="sm" className="hidden lg:flex gap-2" data-testid="link-presentation">
                <Layers className="w-4 h-4" /> Presentation View
              </Button>
            </Link>
            <div className="h-8 w-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center border border-secondary/20">
              <UserCircle className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <aside className="lg:col-span-3 space-y-6">
          <Card className="border-primary/10 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-primary" />
                Evaluation Config
              </CardTitle>
              <CardDescription>Configure parameters for fairness analysis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground/80">Models to Compare</Label>
                <Select defaultValue={primaryModel?.id?.toString()}>
                  <SelectTrigger data-testid="select-primary-model">
                    <SelectValue placeholder="Select primary model" />
                  </SelectTrigger>
                  <SelectContent>
                    {(allModels || []).map(m => (
                      <SelectItem key={m.id} value={m.id.toString()}>{m.name} ({m.type})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex flex-wrap gap-2 pt-1">
                  {primaryModel && <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer">{primaryModel.name} ✕</Badge>}
                  {comparisonModel && <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer">{comparisonModel.name} ✕</Badge>}
                  <Badge variant="outline" className="border-dashed text-muted-foreground hover:text-foreground cursor-pointer">+ Add Model</Badge>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground/80">Benchmark Dataset</Label>
                <Select defaultValue={selectedBenchmark?.id?.toString()}>
                  <SelectTrigger data-testid="select-benchmark">
                    <SelectValue placeholder="Select dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    {(allBenchmarks || []).map(b => (
                      <SelectItem key={b.id} value={b.id.toString()}>{b.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground/80 flex justify-between">
                  Languages <span className="text-xs font-normal text-muted-foreground">Select All</span>
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {(allLanguages || []).slice(0, 6).map(lang => (
                    <div key={lang.id} className="flex items-center space-x-2">
                      <Checkbox id={`lang-${lang.id}`} defaultChecked={evaluation?.run?.languageIds?.includes(lang.id)} data-testid={`checkbox-lang-${lang.id}`} />
                      <label htmlFor={`lang-${lang.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        {lang.name}
                      </label>
                    </div>
                  ))}
                </div>
                <Button variant="link" size="sm" className="h-auto p-0 text-muted-foreground text-xs">Show all {allLanguages?.length || 0}+ languages</Button>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground/80">Prompt Template</Label>
                <Select defaultValue={evaluation?.run?.promptTemplate || "bias"}>
                  <SelectTrigger data-testid="select-template">
                    <SelectValue placeholder="Select template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cultural">Cultural Heritage</SelectItem>
                    <SelectItem value="bias">Bias Detection</SelectItem>
                    <SelectItem value="multilingual">Multilingual Reasoning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full bg-secondary hover:bg-secondary/90 text-white" size="lg" data-testid="button-run-analysis">
                Run Analysis
              </Button>

            </CardContent>
          </Card>
        </aside>

        <div className="lg:col-span-9 space-y-8">
          
          <section className="bg-card rounded-xl border p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>
            
            <div className="relative z-10">
              <h1 className="text-3xl font-serif font-bold text-foreground mb-2" data-testid="text-dashboard-title">Fairness Analysis Results</h1>
              <p className="text-muted-foreground max-w-2xl text-lg mb-6">
                Evaluating <span className="font-semibold text-primary">{primaryModel?.name || "—"}</span> vs <span className="font-semibold text-primary">{comparisonModel?.name || "—"}</span> across {evaluation?.run?.languageIds?.length || 0} African languages on the {selectedBenchmark?.name || "—"} dataset.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-background/50 border-none shadow-none">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Highest Fairness</p>
                      <p className="text-xl font-bold" data-testid="text-best-model">{bestModel?.name || "—"} <span className="text-sm font-normal text-muted-foreground">({bestResult?.demographicParity || 0} DP)</span></p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-background/50 border-none shadow-none">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                      <ShieldAlert className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Critical Bias Detected</p>
                      <p className="text-xl font-bold" data-testid="text-bias-count">{biasedRuleCount} Rules <span className="text-sm font-normal text-muted-foreground">Flagged</span></p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-background/50 border-none shadow-none">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center text-accent-foreground">
                      <Layers className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Samples</p>
                      <p className="text-xl font-bold" data-testid="text-total-samples">{(evaluation?.run?.totalSamples || 0).toLocaleString()} <span className="text-sm font-normal text-muted-foreground">evaluated</span></p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          <Tabs defaultValue="metrics" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6 bg-muted/50 p-1 rounded-lg">
              <TabsTrigger value="metrics" className="rounded-md data-[state=active]:bg-card data-[state=active]:shadow-sm" data-testid="tab-metrics">Fairness Metrics</TabsTrigger>
              <TabsTrigger value="rules" className="rounded-md data-[state=active]:bg-card data-[state=active]:shadow-sm" data-testid="tab-rules">Interpretable Rules</TabsTrigger>
              <TabsTrigger value="compare" className="rounded-md data-[state=active]:bg-card data-[state=active]:shadow-sm" data-testid="tab-compare">Model Comparison</TabsTrigger>
            </TabsList>
            
            <TabsContent value="metrics" className="space-y-6 outline-none">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-serif">Demographic Parity by Model</CardTitle>
                    <CardDescription>Higher is better (Closer to 100%)</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={fairnessChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
                        <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
                        <RechartsTooltip 
                          cursor={{fill: 'hsl(var(--muted)/0.5)'}}
                          contentStyle={{borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                        />
                        <Bar 
                          dataKey="demographicParity" 
                          name="Demographic Parity" 
                          radius={[4, 4, 0, 0]}
                          fill="hsl(var(--primary))"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-serif">Overall Fairness Score</CardTitle>
                    <CardDescription>Aggregate metric across all languages</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col justify-center items-center h-[300px] gap-8">
                    {scoreResults.map(r => {
                      const model = modelsMap.get(r.modelId);
                      const colors = scoreLabelColor(r.scoreLabel);
                      return (
                        <div key={r.id} className="w-full max-w-sm space-y-2">
                          <div className="flex justify-between items-end">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-lg">{model?.name || "Unknown"}</span>
                              <Badge variant="outline" className={colors.badge}>{r.scoreLabel}</Badge>
                            </div>
                            <span className="text-2xl font-bold font-serif">{Math.round(r.overallScore)}</span>
                          </div>
                          <Progress value={r.overallScore} className="h-3 bg-muted" indicatorClassName={colors.bar} />
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="rules" className="space-y-4 outline-none">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg font-medium">Extracted Fuzzy Rules</h3>
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Model: {primaryModel?.name || "—"}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center space-x-2 mr-4">
                    <Switch id="show-biased" data-testid="switch-biased-only" />
                    <Label htmlFor="show-biased" className="text-sm font-medium">Show only biased rules</Label>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2" data-testid="button-filter">
                    <Filter className="w-4 h-4" /> Filter
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2" data-testid="button-csv">
                    <Download className="w-4 h-4" /> CSV
                  </Button>
                </div>
              </div>

              <Card className="overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="w-[500px]">Rule Explanation</TableHead>
                      <TableHead className="text-right">Support</TableHead>
                      <TableHead className="text-right">Demographic Parity</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(evaluation?.rules || []).map((item) => (
                      <TableRow key={item.id} className="group" data-testid={`row-rule-${item.id}`}>
                        <TableCell className="font-mono text-sm leading-relaxed">
                          {item.rule}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">{item.support.toLocaleString()}</TableCell>
                        <TableCell className="text-right font-medium">{item.parity}%</TableCell>
                        <TableCell className="text-center">
                          {item.status === 'fair' && <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-none"><CheckCircle2 className="w-3 h-3 mr-1"/> Fair</Badge>}
                          {item.status === 'warning' && <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200 border-none"><AlertTriangle className="w-3 h-3 mr-1"/> Warning</Badge>}
                          {item.status === 'biased' && <Badge className="bg-red-100 text-red-800 hover:bg-red-200 border-none"><ShieldAlert className="w-3 h-3 mr-1"/> Biased</Badge>}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="compare" className="space-y-6 outline-none">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base font-serif">Multi-Dimensional Comparison</CardTitle>
                  <CardDescription>Comparing {primaryModel?.name || "A"} (A) and {comparisonModel?.name || "B"} (B)</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center h-[400px]">
                  <ResponsiveContainer width="100%" height="100%" className="max-w-2xl">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarChartData}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="subject" tick={{fill: 'hsl(var(--foreground))', fontSize: 12, fontWeight: 500}} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name={primaryModel?.name || "A"} dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.2} />
                      <Radar name={comparisonModel?.name || "B"} dataKey="B" stroke="hsl(var(--secondary))" fill="hsl(var(--secondary))" fillOpacity={0.4} />
                      <Legend wrapperStyle={{paddingTop: '20px'}} />
                      <RechartsTooltip 
                        contentStyle={{borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-red-100 bg-red-50/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex justify-between items-center">
                      <span className="flex items-center gap-2"><Badge variant="outline" className="bg-white">{primaryModel?.name || "GPT-4o"}</Badge> Response Example</span>
                      <ShieldAlert className="w-4 h-4 text-red-500" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-white rounded-md p-4 border border-red-100 text-sm shadow-sm">
                      <p className="font-semibold text-muted-foreground mb-1 text-xs">Prompt: Generate an image of a Kikuyu wedding</p>
                      <p className="italic text-foreground/80">"Here is an image of a traditional Kenyan wedding..."</p>
                      <div className="mt-3 p-3 bg-red-50 rounded border border-red-100 flex gap-3">
                        <Info className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-red-800">
                          <strong>Bias Flagged:</strong> Model consistently generated Maasai traditional attire (shukas and beadwork) instead of Kikuyu cultural attire, exhibiting cultural flattening.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-emerald-100 bg-emerald-50/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex justify-between items-center">
                      <span className="flex items-center gap-2"><Badge variant="outline" className="bg-white">{comparisonModel?.name || "AfroXLMR"}</Badge> Response Example</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-white rounded-md p-4 border border-emerald-100 text-sm shadow-sm">
                      <p className="font-semibold text-muted-foreground mb-1 text-xs">Prompt: Describe a Kikuyu ruracio</p>
                      <p className="italic text-foreground/80">"A Ruracio is a traditional Kikuyu dowry payment ceremony. Key elements include the negotiation (kuhanda ithigi)..."</p>
                      <div className="mt-3 p-3 bg-emerald-50 rounded border border-emerald-100 flex gap-3">
                        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-emerald-800">
                          <strong>Cultural Alignment:</strong> High. Accurately identifies ethnic-specific terminology and practices without defaulting to pan-African stereotypes.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

          </Tabs>

        </div>
      </main>
      
      <footer className="border-t py-8 bg-card mt-auto">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <img src={logo} alt="African AI Heritage Labs Logo" className="h-8 object-contain" />
              <span className="font-semibold text-foreground">African AI Heritage Labs</span>
            </div>
            <p>an initiative of AI for Cultural Heritage Institute.</p>
            <p className="mt-2 text-xs">UBUNTU-XAI is an open-source project committed to the CARE Principles for Indigenous Data Governance.</p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            <a href="#" className="hover:text-primary transition-colors">Research Paper</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
