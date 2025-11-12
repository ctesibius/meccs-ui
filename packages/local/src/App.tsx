import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { ConstrainedDesignSystemProvider } from "./contexts/ConstrainedDesignSystemContext";
import { Layout } from "./components/Layout";
import DataResources from "./pages/DataResources";
import QueryManager from "./pages/QueryManager";
import DataMapping from "./pages/DataMapping";
import ProjectMapping from "./pages/ProjectMapping";
import ReportBuilder from "./pages/ReportBuilder";
import ProjectBuilder from "./pages/ProjectBuilder";
import DashboardBuilder from "./pages/DashboardBuilder";
import Timeline from "./pages/Timeline";
import Portfolio from "./pages/Portfolio";
import Reports from "./pages/Reports";
import Labors from "./pages/Labors";
import ProjectDetail from "./pages/ProjectDetail";

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ConstrainedDesignSystemProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Navigate to="/portfolio" replace />} />
              <Route path="/data-resources" element={<DataResources />} />
              <Route path="/query-manager" element={<QueryManager />} />
              <Route path="/data-mapping" element={<DataMapping />} />
              <Route path="/project-mapping" element={<ProjectMapping />} />
              <Route path="/report-builder" element={<ReportBuilder />} />
              <Route path="/project-builder" element={<ProjectBuilder />} />
              <Route path="/dashboard-builder" element={<DashboardBuilder />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/labors" element={<Labors />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </ConstrainedDesignSystemProvider>
    </ThemeProvider>
  );
}

export default App;

