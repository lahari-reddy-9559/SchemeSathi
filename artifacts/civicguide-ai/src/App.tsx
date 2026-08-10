import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import Landing from '@/pages/landing';
import Auth from '@/pages/auth';
import Dashboard from '@/pages/dashboard';
import Assistant from '@/pages/assistant';
import Schemes from '@/pages/schemes';
import SchemeDetail from '@/pages/scheme-detail';
import Eligibility from '@/pages/eligibility';
import { Documents, Application } from '@/pages/guides';
import Profile from '@/pages/profile';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function Router() {
  return <RoutedErrorBoundary><Switch>
    <Route path="/" component={Landing} />
    <Route path="/login"><Auth mode="login" /></Route>
    <Route path="/register"><Auth mode="register" /></Route>
    <Route path="/dashboard" component={Dashboard} />
    <Route path="/assistant" component={Assistant} />
    <Route path="/schemes" component={Schemes} />
    <Route path="/schemes/:id" component={SchemeDetail} />
    <Route path="/eligibility" component={Eligibility} />
    <Route path="/documents" component={Documents} />
    <Route path="/application" component={Application} />
    <Route path="/profile" component={Profile} />
    <Route component={NotFound} />
  </Switch></RoutedErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;