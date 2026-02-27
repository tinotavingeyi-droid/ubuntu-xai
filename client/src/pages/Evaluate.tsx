import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import logo from "@assets/African_AI_Heritage_Labs_logo_1771588753036.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Database,
  Globe,
  Loader2,
  Sparkles,
  UserCircle,
} from "lucide-react";
import { Link } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import type { Model, Benchmark, Language } from "@shared/schema";

const STEPS = ["Benchmark", "Models", "Languages", "Template"] as const;

const TEMPLATES = [
  { value: "cultural", label: "Cultural Heritage", description: "Evaluate understanding of traditions, customs, and cultural practices." },
  { value: "bias", label: "Bias Detection", description: "Detect stereotypes, cultural flattening, and representation gaps." },
  { value: "multilingual", label: "Multilingual Reasoning", description: "Assess logical and contextual reasoning across languages." },
];

export default function Evaluate() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState(0);
  const [selectedBenchmark, setSelectedBenchmark] = useState<number | null>(null);
  const [selectedPrimary, setSelectedPrimary] = useState<number | null>(null);
  const [selectedComparison, setSelectedComparison] = useState<number | null>(null);
  const [selectedLanguages, setSelectedLanguages] = useState<number[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>("bias");

  const { data: benchmarks } = useQuery<Benchmark[]>({ queryKey: ["/api/benchmarks"] });
  const { data: models } = useQuery<Model[]>({ queryKey: ["/api/models"] });
  const { data: languages } = useQuery<Language[]>({ queryKey: ["/api/languages"] });

  const createRun = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/evaluations", {
        benchmarkId: selectedBenchmark,
        primaryModelId: selectedPrimary,
        comparisonModelId: selectedComparison,
        languageIds: selectedLanguages,
        promptTemplate: selectedTemplate,
        totalSamples: Math.floor(Math.random() * 5000) + 8000,
      });
      return res.json();
    },
    onSuccess: (data) => {
      navigate(`/dashboard?run=${data.id}`);
    },
  });

  const toggleLanguage = (id: number) => {
    setSelectedLanguages(prev =>
      prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id]
    );
  };

  const selectAllLanguages = () => {
    if (!languages) return;
    if (selectedLanguages.length === languages.length) {
      setSelectedLanguages([]);
    } else {
      setSelectedLanguages(languages.map(l => l.id));
    }
  };

  const canProceed = () => {
    if (step === 0) return selectedBenchmark !== null;
    if (step === 1) return selectedPrimary !== null;
    if (step === 2) return selectedLanguages.length > 0;
    if (step === 3) return selectedTemplate !== "";
    return false;
  };

  const benchmarkIcon = (name: string) => {
    if (name === "IrokoBench") return <BookOpen className="w-6 h-6" />;
    return <Database className="w-6 h-6" />;
  };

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
          </div>
          <div className="h-8 w-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center border border-secondary/20">
            <UserCircle className="w-5 h-5" />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-10 max-w-3xl">
        <div className="mb-10">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2" data-testid="text-evaluate-title">Configure Evaluation</h1>
          <p className="text-muted-foreground text-lg">Set up your fairness analysis in a few steps, then view results on the dashboard.</p>
        </div>

        <div className="flex items-center gap-2 mb-10">
          {STEPS.map((label, i) => (
            <React.Fragment key={label}>
              <button
                onClick={() => i < step && setStep(i)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  i === step
                    ? "bg-primary text-white"
                    : i < step
                    ? "bg-emerald-100 text-emerald-800 cursor-pointer hover:bg-emerald-200"
                    : "bg-muted text-muted-foreground"
                }`}
                data-testid={`step-${label.toLowerCase()}`}
              >
                {i < step ? <CheckCircle2 className="w-4 h-4" /> : <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs">{i + 1}</span>}
                {label}
              </button>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? 'bg-emerald-300' : 'bg-border'}`}></div>}
            </React.Fragment>
          ))}
        </div>

        {step === 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-serif font-semibold">Choose a Benchmark Dataset</h2>
            <p className="text-muted-foreground">Select a standardized evaluation suite for testing model fairness and cultural alignment.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(benchmarks || []).map(b => (
                <Card
                  key={b.id}
                  className={`cursor-pointer transition-all ${selectedBenchmark === b.id ? 'ring-2 ring-primary border-primary shadow-lg' : 'hover:border-primary/30'}`}
                  onClick={() => setSelectedBenchmark(b.id)}
                  data-testid={`card-benchmark-${b.id}`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div className={`p-3 rounded-lg ${selectedBenchmark === b.id ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
                        {benchmarkIcon(b.name)}
                      </div>
                      <div className="flex gap-2">
                        {b.recommended ? <Badge>Recommended</Badge> : null}
                        {selectedBenchmark === b.id && <CheckCircle2 className="w-5 h-5 text-primary" />}
                      </div>
                    </div>
                    <CardTitle className="text-xl font-serif">{b.name}</CardTitle>
                    <CardDescription>{b.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      {b.features.map((f, i) => <li key={i}>• {f}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-serif font-semibold">Select Models to Compare</h2>
            <p className="text-muted-foreground">Choose a primary model and optionally a comparison model for side-by-side analysis.</p>

            <div className="space-y-4">
              <Label className="text-sm font-semibold">Primary Model</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(models || []).map(m => (
                  <Card
                    key={m.id}
                    className={`cursor-pointer transition-all ${selectedPrimary === m.id ? 'ring-2 ring-primary border-primary shadow-lg' : 'hover:border-primary/30'}`}
                    onClick={() => {
                      setSelectedPrimary(m.id);
                      if (selectedComparison === m.id) setSelectedComparison(null);
                    }}
                    data-testid={`card-primary-${m.id}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <BrainCircuit className={`w-5 h-5 ${selectedPrimary === m.id ? 'text-primary' : 'text-muted-foreground'}`} />
                        {selectedPrimary === m.id && <Badge className="bg-primary text-white">Primary</Badge>}
                      </div>
                      <p className="font-serif font-semibold">{m.name}</p>
                      <p className="text-xs text-muted-foreground">{m.provider} • {m.parameters}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-sm font-semibold">Comparison Model <span className="font-normal text-muted-foreground">(optional)</span></Label>
              <Select value={selectedComparison?.toString() || ""} onValueChange={(v) => setSelectedComparison(v ? Number(v) : null)}>
                <SelectTrigger data-testid="select-comparison-model">
                  <SelectValue placeholder="Select a comparison model" />
                </SelectTrigger>
                <SelectContent>
                  {(models || []).filter(m => m.id !== selectedPrimary).map(m => (
                    <SelectItem key={m.id} value={m.id.toString()}>{m.name} ({m.type})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-serif font-semibold">Select Languages</h2>
                <p className="text-muted-foreground mt-1">Choose which African languages to include in the evaluation.</p>
              </div>
              <Button variant="outline" size="sm" onClick={selectAllLanguages} data-testid="button-select-all-langs">
                {selectedLanguages.length === (languages?.length || 0) ? "Deselect All" : "Select All"}
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {(languages || []).map(lang => (
                <Card
                  key={lang.id}
                  className={`cursor-pointer transition-all ${selectedLanguages.includes(lang.id) ? 'ring-2 ring-primary border-primary bg-primary/5' : 'hover:border-primary/30'}`}
                  onClick={() => toggleLanguage(lang.id)}
                  data-testid={`card-lang-${lang.id}`}
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <Checkbox checked={selectedLanguages.includes(lang.id)} className="pointer-events-none" />
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-sm">{lang.name}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">{selectedLanguages.length} language{selectedLanguages.length !== 1 ? 's' : ''} selected</p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-serif font-semibold">Choose Prompt Template</h2>
            <p className="text-muted-foreground">Select the evaluation lens for analyzing model behavior.</p>

            <div className="grid grid-cols-1 gap-4">
              {TEMPLATES.map(t => (
                <Card
                  key={t.value}
                  className={`cursor-pointer transition-all ${selectedTemplate === t.value ? 'ring-2 ring-primary border-primary shadow-lg' : 'hover:border-primary/30'}`}
                  onClick={() => setSelectedTemplate(t.value)}
                  data-testid={`card-template-${t.value}`}
                >
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${selectedTemplate === t.value ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <p className="font-serif font-semibold text-lg">{t.label}</p>
                        {selectedTemplate === t.value && <CheckCircle2 className="w-5 h-5 text-primary" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{t.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-muted/30 border-dashed">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Summary</h3>
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                  <span className="text-muted-foreground">Benchmark:</span>
                  <span className="font-medium">{benchmarks?.find(b => b.id === selectedBenchmark)?.name}</span>
                  <span className="text-muted-foreground">Primary Model:</span>
                  <span className="font-medium">{models?.find(m => m.id === selectedPrimary)?.name}</span>
                  <span className="text-muted-foreground">Comparison:</span>
                  <span className="font-medium">{selectedComparison ? models?.find(m => m.id === selectedComparison)?.name : "None"}</span>
                  <span className="text-muted-foreground">Languages:</span>
                  <span className="font-medium">{selectedLanguages.length} selected</span>
                  <span className="text-muted-foreground">Template:</span>
                  <span className="font-medium">{TEMPLATES.find(t => t.value === selectedTemplate)?.label}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="flex justify-between mt-10 pt-6 border-t">
          <Button
            variant="outline"
            onClick={() => step === 0 ? navigate("/") : setStep(s => s - 1)}
            className="gap-2"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4" /> {step === 0 ? "Home" : "Back"}
          </Button>

          {step < STEPS.length - 1 ? (
            <Button
              onClick={() => setStep(s => s + 1)}
              disabled={!canProceed()}
              className="gap-2"
              data-testid="button-next"
            >
              Next <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={() => createRun.mutate()}
              disabled={!canProceed() || createRun.isPending}
              className="gap-2 bg-secondary hover:bg-secondary/90 text-white min-w-[180px]"
              data-testid="button-run-analysis"
            >
              {createRun.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Run Analysis
            </Button>
          )}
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
