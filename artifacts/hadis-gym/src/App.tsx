import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';
import { MembershipProvider } from '@/context/MembershipContext';

import Home from '@/pages/Home';
import Programs from '@/pages/Programs';
import Trainers from '@/pages/Trainers';
import Pricing from '@/pages/Pricing';
import Blog from '@/pages/Blog';
import Contact from '@/pages/Contact';
import AppLayout from '@/components/layout/AppLayout';

const queryClient = new QueryClient();

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/programs" component={Programs} />
        <Route path="/trainers" component={Trainers} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/blog" component={Blog} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <MembershipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </MembershipProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;