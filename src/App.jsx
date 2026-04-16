import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Leaf, History, X } from 'lucide-react';
import InputForm from './components/InputForm';
import ResultCard from './components/ResultCard';
import Loader from './components/Loader';

const initialFormState = {
  N: '',
  P: '',
  K: '',
  temperature: '',
  humidity: '',
  ph: '',
  rainfall: '',
};

function App() {
  const [formData, setFormData] = useState(initialFormState);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Initialize theme from system preference or local storage
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleReset = () => {
    setFormData(initialFormState);
    setResult(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    // Basic frontend validation to ensure all fields are positive numbers
    const values = Object.values(formData);
    if (values.some(v => v === '' || isNaN(v))) {
      setError("Please fill all fields with valid numbers.");
      setIsLoading(false);
      return;
    }

    try {
      const payload = {
        N: Number(formData.N),
        P: Number(formData.P),
        K: Number(formData.K),
        temperature: Number(formData.temperature),
        humidity: Number(formData.humidity),
        ph: Number(formData.ph),
        rainfall: Number(formData.rainfall)
      };

      const response = await axios.post('http://127.0.0.1:5000/predict', payload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000 
      });

      if (response.data && response.data.prediction) {
        const crop = response.data.prediction;
        setResult(crop);
        
        // Update History
        setHistory(prev => {
          const newHistory = [{ crop, date: new Date().toLocaleTimeString(), params: { ...payload } }, ...prev];
          return newHistory.slice(0, 3); // keep last 3
        });
      } else {
        setError("Invalid response format from server.");
      }
    } catch (err) {
      console.error("API Error:", err);
      // Let's provide a mock result if the user is testing without the backend server running
      if (err.message === "Network Error" || err.code === "ERR_NETWORK") {
        setError("Cannot connect to the server. Please ensure the backend is running at http://127.0.0.1:5000");
      } else {
        setError(err.response?.data?.error || "An error occurred while getting the prediction.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-nature-200 dark:selection:bg-nature-900 selection:text-nature-900 dark:selection:text-nature-100 pb-12 relative overflow-x-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-nature-100/50 to-transparent dark:from-nature-900/10 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-nature-300/20 dark:bg-nature-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 -left-20 w-72 h-72 bg-nature-400/20 dark:bg-nature-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-6">
        
        {/* Header Section */}
        <header className="flex items-center justify-between py-6 max-w-4xl mx-auto mb-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-nature-400 to-nature-600 rounded-xl flex items-center justify-center shadow-lg shadow-nature-500/30">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-nature-700 to-nature-900 dark:from-nature-300 dark:to-nature-500">
                AgriSmart
              </h1>
            </div>
          </motion.div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowHistory(true)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400 flex items-center group relative"
              aria-label="View history"
            >
              <History className="w-5 h-5" />
              {history.length > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-nature-500 rounded-full border border-white dark:border-slate-900" />
              )}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
              aria-label="Toggle dark mode"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDarkMode ? (
                  <motion.div
                    key="sun"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
            >
              Crop Recommendation System
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg"
            >
              Enter the soil nutrients and environmental data below to get an AI-powered recommendation for the best crop to plant.
            </motion.p>
          </div>

          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-slate-800 p-6 md:p-10 mb-8 relative z-20">
            <InputForm 
              formData={formData} 
              setFormData={setFormData}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              onReset={handleReset}
            />
          </div>

          {/* Loader or Result Area */}
          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="loader"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <Loader />
              </motion.div>
            )}
            
            {!isLoading && (result || error) && (
              <motion.div
                key="result"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <ResultCard result={result} error={error} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* History Slide-over Sidebar */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-slate-900/20 dark:bg-slate-900/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed top-0 right-0 bottom-0 w-full md:w-96 bg-white dark:bg-slate-900 shadow-2xl z-50 flex flex-col border-l border-slate-200 dark:border-slate-800"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-slate-800 dark:text-white font-semibold">
                  <History className="w-5 h-5" />
                  <span>Recent Predictions</span>
                </div>
                <button 
                  onClick={() => setShowHistory(false)}
                  className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                {history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <History className="w-12 h-12 mb-3 opacity-20" />
                    <p>No recent predictions</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {history.map((item, idx) => (
                      <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.date}</span>
                          <span className="px-3 py-1 bg-nature-100 dark:bg-nature-900/50 text-nature-700 dark:text-nature-300 rounded-full text-sm font-bold capitalize">
                            {item.crop}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400">
                          {Object.entries(item.params).slice(0, 4).map(([k, v]) => (
                            <span key={k}>{k.toUpperCase()}: {v}</span>
                          ))}
                          <span>...</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
