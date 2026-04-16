import React from 'react';
import { motion } from 'framer-motion';
import { Sprout } from 'lucide-react';

const Loader = ({ text = "Analyzing Soil Data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          times: [0, 0.5, 1],
          repeat: Infinity,
        }}
        className="relative"
      >
        <div className="absolute inset-0 bg-nature-400 rounded-full blur-md opacity-30 animate-pulse"></div>
        <Sprout className="w-12 h-12 text-nature-600 dark:text-nature-400 relative z-10" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
        className="text-nature-700 dark:text-nature-300 font-medium"
      >
        {text}
      </motion.p>
    </div>
  );
};

export default Loader;
