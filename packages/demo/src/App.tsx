import { Toaster } from "@ctesibius/meccs-ui";
import { SonnerToaster } from "@ctesibius/meccs-ui";
import { TooltipProvider } from "@ctesibius/meccs-ui";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { DesignSystemProvider } from "@ctesibius/meccs-ui";
import { DemoDesignSystemProvider } from "./contexts/DemoDesignSystemContext";
import Index from "./pages/Index";
import Components from "./pages/Components";
import Blocks from "./pages/Blocks";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <DesignSystemProvider>
        <DemoDesignSystemProvider>
          <TooltipProvider>
            <Toaster />
            <SonnerToaster />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/components" element={<Components />} />
                <Route path="/blocks" element={<Blocks />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </DemoDesignSystemProvider>
      </DesignSystemProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
