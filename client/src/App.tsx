import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Scripts from "@/pages/Scripts";
import { Navigation } from "@/components/Navigation";

function Router() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/scripts" component={Scripts} />
          {/* Fallback to 404 */}
          <Route component={NotFound} />
        </Switch>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-8 mt-auto bg-black/20">
        <div className="container mx-auto px-4 text-center text-xs text-zinc-600">
          <p>© 2024 Nexus Exec. All rights reserved.</p>
          <p className="mt-2">Not affiliated with Roblox Corporation.</p>
        </div>
      </footer>
    </div>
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
