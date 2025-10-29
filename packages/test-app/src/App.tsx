import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DesignSystemProvider, TooltipProvider, Toaster, SonnerToaster } from '@meccs-ui/core';
import Layout from './components/Layout';
import Home from './pages/Home';
import FormsTest from './pages/FormsTest';
import NavigationTest from './pages/NavigationTest';
import OverlaysTest from './pages/OverlaysTest';
import DataDisplayTest from './pages/DataDisplayTest';
import FeedbackTest from './pages/FeedbackTest';
import UtilityTest from './pages/UtilityTest';
import HooksTest from './pages/HooksTest';
import ThemeTest from './pages/ThemeTest';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <DesignSystemProvider>
        <TooltipProvider>
          <Toaster />
          <SonnerToaster />
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/forms" element={<FormsTest />} />
                <Route path="/navigation" element={<NavigationTest />} />
                <Route path="/overlays" element={<OverlaysTest />} />
                <Route path="/data-display" element={<DataDisplayTest />} />
                <Route path="/feedback" element={<FeedbackTest />} />
                <Route path="/utility" element={<UtilityTest />} />
                <Route path="/hooks" element={<HooksTest />} />
                <Route path="/theme" element={<ThemeTest />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </TooltipProvider>
      </DesignSystemProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

