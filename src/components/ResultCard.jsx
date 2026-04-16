import React from 'react';
import { motion } from 'framer-motion';
import { Wheat, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

const ResultCard = ({ result, error }) => {
  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full p-6 mt-8 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 shadow-sm"
      >
        <div className="flex flex-col items-center justify-center space-y-3 text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-800 dark:text-red-300">Oops! Something went wrong</h3>
            <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (!result) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
      className="w-full mt-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-nature-400/20 to-nature-600/20 dark:from-nature-500/10 dark:to-nature-800/10 rounded-2xl animate-pulse" />
      <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-nature-300 to-nature-600 dark:from-nature-500 dark:to-nature-800">
        <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
          <motion.div 
            initial={{ rotate: -20, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-nature-100 to-nature-200 dark:from-nature-900 dark:to-nature-800 flex items-center justify-center shadow-inner"
          >
            <Wheat className="w-8 h-8 text-nature-600 dark:text-nature-400" />
          </motion.div>
          <div className="space-y-1">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Recommended Crop</p>
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-nature-600 to-nature-800 dark:from-nature-300 dark:to-nature-500 capitalize">
              {result} 🌾
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mt-2">
            Based on the provided soil and weather data, this is the most optimal crop to cultivate for maximum yield.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
