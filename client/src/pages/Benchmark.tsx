import React from "react";
import { useQuery } from "@tanstack/react-query";
import logo from "@assets/African_AI_Heritage_Labs_logo_1771588753036.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserCircle, Download, Database, BookOpen, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import type { Benchmark as BenchmarkType } from "@shared/schema";

export default function Benchmark() {
  const { data: benchmarks, isLoading } = useQuery<BenchmarkType[]>({ queryKey: ["/api/benchmarks"] });

  const iconMap: Record<string, React.ReactNode> = {
    IrokoBench: <BookOpen className="w-6 h-6" />,
    INJONGO: <Database className="w-6 h-6" />,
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
            <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
              <Button variant="ghost" className="text-primary bg-primary/5">Benchmark</Button>
              <Link href="/models"><Button variant="ghost" className="text-muted-foreground hover:text-primary" data-testid="link-models">Models</Button></Link>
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

      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2" data-testid="text-benchmark-title">Select Benchmark</h1>
          <p className="text-muted-foreground text-lg">Choose a standardized suite to evaluate model fairness and cultural alignment.</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(benchmarks || []).map(b => (
              <Card key={b.id} className={`${b.recommended ? 'border-primary/20 hover:border-primary/50' : 'hover:border-primary/30'} transition-colors cursor-pointer group`} data-testid={`card-benchmark-${b.id}`}>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div className={`p-3 ${b.recommended ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'} rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors`}>
                      {iconMap[b.name] || <Database className="w-6 h-6" />}
                    </div>
                    {b.recommended ? <Badge>Recommended</Badge> : null}
                  </div>
                  <CardTitle className="text-xl font-serif">{b.name}</CardTitle>
                  <CardDescription>{b.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                    {b.features.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={b.recommended ? "secondary" : "outline"} data-testid={`button-select-${b.id}`}>
                    Select {b.name}
                  </Button>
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
