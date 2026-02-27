import React from "react";
import logo from "@assets/African_AI_Heritage_Labs_logo_1771588753036.png";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Globe, Shield, Sparkles, Code2, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="sticky top-0 z-30 w-full border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src={logo} 
              alt="UBUNTU-XAI Logo" 
              className="h-10 w-10 object-contain"
            />
            <span className="font-serif font-bold text-xl tracking-tight text-primary">UBUNTU-XAI</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">Dashboard</Link>
            <Link href="/benchmark" className="text-muted-foreground hover:text-primary transition-colors">Benchmark</Link>
            <Link href="/models" className="text-muted-foreground hover:text-primary transition-colors">Models</Link>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">GitHub</a>
          </nav>

          <Link href="/evaluate">
            <Button className="bg-primary hover:bg-primary/90 text-white hidden sm:flex">
              Launch Platform
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 -z-10"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 -z-10"></div>
          
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary/10 text-secondary mb-6">
              ✨ Introducing UBUNTU-XAI v1.0
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-foreground mb-6 leading-tight">
              Because AI Should <br/><span className="text-primary">See All of Us</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              An open-source research toolkit for evaluating AI bias, fairness, and cultural alignment across African languages and heritage contexts.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/evaluate">
                <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8 gap-2">
                  Try the Dashboard <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 px-8 gap-2">
                <Code2 className="w-4 h-4" /> View on GitHub
              </Button>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Fairness Through an African Lens</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Standard benchmarks don't catch cultural failures. UBUNTU-XAI was built by African researchers to reveal them and fix them.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-xl border shadow-sm">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">25+ African Languages</h3>
                <p className="text-muted-foreground leading-relaxed">Systematically evaluate models across diverse linguistic contexts, from Yoruba to Swahili, Hausa to Amharic, capturing nuance standard benchmarks miss.</p>
              </div>

              <div className="bg-card p-8 rounded-xl border shadow-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-lg flex items-center justify-center mb-6 relative z-10">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 relative z-10">Bias Detection</h3>
                <p className="text-muted-foreground leading-relaxed relative z-10">Flag patterns of misrepresentation, stereotyping, and erasure. Go beyond accuracy to measure true demographic parity and equalized odds.</p>
              </div>

              <div className="bg-card p-8 rounded-xl border shadow-sm">
                <div className="w-12 h-12 bg-accent/20 text-accent-foreground rounded-lg flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">Interpretable Rules</h3>
                <p className="text-muted-foreground leading-relaxed">Extract human-readable explanations of model decisions. Understand the 'why' behind biased outputs with intuitive fuzzy logic rules.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PHILOSOPHY SECTION */}
        <section className="py-24">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="bg-primary rounded-2xl p-8 md:p-12 text-primary-foreground relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-white leading-tight">The Ubuntu Philosophy</h2>
                  <p className="text-primary-foreground/80 text-lg mb-6 leading-relaxed">
                    "I am because we are." Our humanity is intertwined. An AI that serves some but harms others fails us all.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="mt-1 bg-white/20 p-1 rounded-full"><Users className="w-4 h-4 text-white" /></div>
                      <span className="text-primary-foreground/90"><strong>Interconnectedness:</strong> AI decisions ripple through communities.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-1 bg-white/20 p-1 rounded-full"><Users className="w-4 h-4 text-white" /></div>
                      <span className="text-primary-foreground/90"><strong>Cultural Grounding:</strong> Fairness must be defined by those it affects.</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white/10 border border-white/20 p-6 rounded-xl backdrop-blur-sm">
                  <p className="italic text-lg text-white/90 leading-relaxed font-serif">
                    "Today's AI systems were trained on data that largely excludes Africa. They default to Maasai when depicting any Kenyan group, fail to understand Yoruba proverbs, and generate culturally hollow outputs that miss what matters."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-card mt-auto">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
          <div className="flex flex-col gap-3 max-w-md text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <img 
                src={logo} 
                alt="African AI Heritage Labs Logo" 
                className="h-10 object-contain"
              />
              <span className="font-semibold text-foreground text-lg">African AI Heritage Labs</span>
            </div>
            <p className="text-base">An initiative of AI for Cultural Heritage Institute.</p>
            <p className="mt-2 text-xs opacity-80">UBUNTU-XAI is an open-source project committed to the CARE Principles for Indigenous Data Governance.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors font-medium">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors font-medium">GitHub</a>
            <a href="#" className="hover:text-primary transition-colors font-medium">Research Paper</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
