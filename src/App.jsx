import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ToastContainer from "./components/ToastContainer";
import Home from "./pages/Home";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <div className="bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 font-sans antialiased transition-colors duration-300 selection:bg-accent-500 selection:text-white overflow-x-hidden min-h-screen relative">
            {/* Background Ambient Glow & Grid */}
            <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0"></div>
            <div className="fixed top-0 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl pointer-events-none animate-blob z-0"></div>
            <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl pointer-events-none animate-blob animation-delay-2000 z-0"></div>

            {/* Navigation Bar */}
            <Navbar />

            {/* Main Content */}
            <main className="relative z-10">
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </main>

            {/* Footer */}
            <Footer />

            {/* Toast Notification Container */}
            <ToastContainer />
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
