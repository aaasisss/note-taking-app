import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { Button } from "./components/ui/button";
import {
  Moon,
  Sun,
  Notebook,
  BookOpen,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import NotePage from "./pages/NotePage";

function HomePage() {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check if user has a theme preference
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 min-h-screen flex flex-col">
        {/* Header with dark mode toggle */}
        <header className="py-6 flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            className="rounded-full hover:bg-indigo-100 dark:hover:bg-slate-800"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-indigo-600" />
            )}
          </Button>
        </header>

        {/* Main content */}
        <main className="flex-1 flex flex-col items-center justify-center py-12">
          <div className="max-w-4xl w-full mx-auto">
            {/* Hero section */}
            <div className="text-center space-y-8 mb-16">
              <div className="inline-flex items-center justify-center p-4 rounded-full bg-indigo-100 dark:bg-slate-800 mb-6">
                <Notebook className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h1 className="text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
                Note Taking App
              </h1>
              <p className="text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Your personal space for thoughts, ideas, and everything in
                between. Organize your mind, one note at a time.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-20">
              <Button
                size="lg"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-10 py-7 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => navigate("/new")}
              >
                <Sparkles className="mr-3 h-6 w-6" />
                Get Started
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-indigo-200 dark:border-slate-700 hover:bg-indigo-50 dark:hover:bg-slate-800 px-10 py-7 text-lg rounded-xl"
              >
                <BookOpen className="mr-3 h-6 w-6" />
                Learn More
              </Button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg border border-indigo-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-indigo-100 dark:bg-slate-700 mb-6">
                  <Notebook className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-200 mb-4">
                  Simple Notes
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                  Quick and intuitive note creation with rich text formatting
                  and seamless organization.
                </p>
              </div>
              <div className="p-8 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg border border-indigo-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-indigo-100 dark:bg-slate-700 mb-6">
                  <BookOpen className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-200 mb-4">
                  Organize
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                  Categorize and tag your notes for easy retrieval and better
                  organization.
                </p>
              </div>
              <div className="p-8 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg border border-indigo-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-indigo-100 dark:bg-slate-700 mb-6">
                  <Sparkles className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-200 mb-4">
                  Smart Features
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                  AI-powered suggestions and smart organization for enhanced
                  productivity.
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-8 text-center text-slate-500 dark:text-slate-400">
          <p className="text-lg">
            © 2024 Note Taking App. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/new" element={<NotePage />} />
      </Routes>
    </Router>
  );
}

export default App;
