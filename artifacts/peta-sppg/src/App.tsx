import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import SppgList from "@/pages/sppg-list";
import SppgDetail from "@/pages/sppg-detail";
import KdmpList from "@/pages/kdmp-list";
import KdmpDetail from "@/pages/kdmp-detail";
import KegiatanList from "@/pages/kegiatan-list";
import KegiatanDetail from "@/pages/kegiatan-detail";
import Sidebar from "@/components/sidebar";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/sppg" component={SppgList} />
          <Route path="/sppg/:id" component={SppgDetail} />
          <Route path="/kdmp" component={KdmpList} />
          <Route path="/kdmp/:id" component={KdmpDetail} />
          <Route path="/kegiatan" component={KegiatanList} />
          <Route path="/kegiatan/:id" component={KegiatanDetail} />
          <Route component={NotFound} />
        </Switch>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
