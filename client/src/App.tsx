import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { authService } from "./lib/auth";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import NotFound from "@/pages/not-found";

function AuthGuard({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      setLocation('/login');
    }
  }, [setLocation]);

  if (!authService.isAuthenticated()) {
    return null;
  }

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/dashboard">
        <AuthGuard>
          <Dashboard />
        </AuthGuard>
      </Route>
      <Route path="/media">
        <AuthGuard>
          <Dashboard />
        </AuthGuard>
      </Route>
      <Route path="/users">
        <AuthGuard>
          <Dashboard />
        </AuthGuard>
      </Route>
      <Route path="/analytics">
        <AuthGuard>
          <Dashboard />
        </AuthGuard>
      </Route>
      <Route path="/api-docs">
        <AuthGuard>
          <Dashboard />
        </AuthGuard>
      </Route>
      <Route path="/">
        <AuthGuard>
          <Dashboard />
        </AuthGuard>
      </Route>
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
