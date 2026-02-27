import React from "react";
import { useQuery } from "@tanstack/react-query";
import logo from "@assets/African_AI_Heritage_Labs_logo_1771588753036.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserCircle, Download, BrainCircuit, ShieldAlert, CheckCircle2, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import type { Model } from "@shared/schema";

const typeBadge = (type: string) => {
  switch (type) {
    case "afrocentric":
      return <Badge variant="outline" className="border-emerald-200 text-emerald-700 bg-emerald-50">Afrocentric</Badge>;
    case "commercial":
      return <Badge variant="outline" className="border-blue-200 text-blue-700 bg-blue-50">Commercial</Badge>;
    case "open":
      return <Badge variant="outline" className="border-purple-200 text-purple-700 bg-purple-50">Open Source</Badge>;
    default:
      return <Badge variant="outline">{type}</Badge>;
  }
};

const alignmentColor = (score: number) => {
  if (score >= 80) return "text-emerald-600";
  if (score >= 60) return "text-orange-600";
  return "text-red-600";
};

const biasColor = (score: number) => {
  if (score <= 20) return "text-emerald-600";
  if (score <= 50) return "text-orange-600";
  return "text-red-600";
};

export default function Models() {
  const { data: models, isLoading } = useQuery<Model[]>({ queryKey: ["/api/models"] });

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
              <Button variant="ghost" className="text-primary bg-primary/5">Models</Button>
              <Link href="/dashboard"><Button variant="ghost" className="text-muted-foreground hover:text-primary" data-testid="link-results">Results</Button></Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" className="hidden lg:flex gap-2" data-testid="button-export">
              <Download className="w-4 h-4" /> Export Report
            </Button>
            <div className="h-8 w-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center border border-secondary/20">
              <UserCircle className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground mb-2" data-testid="text-models-title">Model Directory</h1>
            <p className="text-muted-foreground text-lg">Browse available AI models and their base cultural alignment scores.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90" data-testid="button-add-model">Add Custom Model</Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(models || []).map(model => (
              <Card key={model.id} data-testid={`card-model-${model.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className={`p-2 ${model.type === 'afrocentric' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'} rounded-md`}>
                      <BrainCircuit className="w-5 h-5" />
                    </div>
                    {typeBadge(model.type)}
                  </div>
                  <CardTitle className="text-lg font-serif">{model.name}</CardTitle>
                  <CardDescription>{model.provider} {model.parameters ? `• ${model.parameters}` : ''}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Cultural Alignment</span>
                      <span className={`font-semibold ${alignmentColor(model.culturalAlignment)} flex items-center gap-1`}>
                        {model.culturalAlignment >= 80 ? <CheckCircle2 className="w-3 h-3"/> : model.culturalAlignment < 50 ? <ShieldAlert className="w-3 h-3"/> : null}
                        {model.culturalAlignment}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Bias Score (Lower is better)</span>
                      <span className={`font-semibold ${biasColor(model.biasScore)}`}>{model.biasScore}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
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
