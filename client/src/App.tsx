import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Homepage from "@/pages/homepage";
import TrainingCamp from "@/pages/training-camp";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";
import ReactPixel from "react-facebook-pixel";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

function RouteTracker() {
  const [location] = useLocation();
  
  useEffect(() => {
    try {
      if (window.fbq) {
        ReactPixel.pageView();
      }
    } catch (error) {
      console.error('Meta Pixel pageView failed:', error);
    }
  }, [location]);
  
  return null;
}

function Router() {
  return (
    <Switch>
      <RouteTracker />
      <Route path="/" component={Homepage} />
      <Route path="/trainingcamp" component={TrainingCamp} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    try {
      const pixelId = import.meta.env.VITE_META_PIXEL_ID;
      
      if (pixelId) {
        const options = {
          autoConfig: true,
          debug: false,
        };
        
        ReactPixel.init(pixelId, undefined, options);
        ReactPixel.pageView();
      }
    } catch (error) {
      console.error('Meta Pixel initialization failed:', error);
    }
  }, []);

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
