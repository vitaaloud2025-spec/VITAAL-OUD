import { Router, Switch, Route } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScrollToTop } from "@/components/ScrollToTop";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AboutPage from "@/pages/AboutPage";
import CoachingPage from "@/pages/CoachingPage";
import OndernemersPage from "@/pages/OndernemersPage";
import EbookPage from "@/pages/EbookPage";
import ReviewsPage from "@/pages/ReviewsPage";
import ContactPage from "@/pages/ContactPage";
import { useEffect } from "react";
import { initPerformance } from "@/lib/performance";
import { useLocation } from "wouter";

function AppRouter() {
  const [location] = useLocation();

  useEffect(() => {
    // Run performance script on route change to catch new elements
    // use setTimeout to ensure DOM is updated
    const timer = setTimeout(() => {
      initPerformance();
    }, 100);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <Router hook={useHashLocation}>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home}/>
        <Route path="/over-mij" component={AboutPage}/>
        <Route path="/coaching" component={CoachingPage}/>
        <Route path="/ondernemers" component={OndernemersPage}/>
        <Route path="/ebook" component={EbookPage}/>
        <Route path="/ervaringen" component={ReviewsPage}/>
        <Route path="/contact" component={ContactPage}/>
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AppRouter />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
