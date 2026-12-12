import { Routes, Route } from "react-router-dom";
import {
  // useQuery,
  // useMutation,
  // useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import AnalyzePage from "./pages/AnalyzePage";
import DisplayResultPage from "./pages/DisplayResultPage";
import AboutPage from "./pages/AboutPage";
import LandingPageAnalyze from "./pages/LandingPageAnalyze";



const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <div className="flex flex-1 flex-col bg-bg text-ink min-h-screen ">
        <Navbar />

        <main className="flex-1 ">
          <Routes>
            <Route path="/analyze" element={<AnalyzePage />} />
            <Route path="/result" element={<DisplayResultPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/" element={<LandingPageAnalyze />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </QueryClientProvider>

  );
}
