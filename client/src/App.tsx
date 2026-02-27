import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import Benchmark from "@/pages/Benchmark";
import Models from "@/pages/Models";
import Evaluate from "@/pages/Evaluate";
import Presentation from "@/pages/Presentation";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/evaluate" component={Evaluate}/>
      <Route path="/dashboard" component={Dashboard}/>
      <Route path="/benchmark" component={Benchmark}/>
      <Route path="/models" component={Models}/>
      <Route path="/presentation" component={Presentation}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
