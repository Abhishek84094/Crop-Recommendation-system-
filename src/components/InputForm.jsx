import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, Send, TestTube2, Thermometer, Droplets, FlaskConical, CloudRain, Beaker, Leaf } from 'lucide-react';
import InputField from './InputField';

const InputForm = ({ formData, setFormData, onSubmit, isLoading, onReset }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fields = [
    { name: 'N', label: 'Nitrogen (N)', placeholder: 'e.g., 90', icon: Beaker, tooltip: 'Ratio of Nitrogen content in soil' },
    { name: 'P', label: 'Phosphorus (P)', placeholder: 'e.g., 42', icon: FlaskConical, tooltip: 'Ratio of Phosphorus content in soil' },
    { name: 'K', label: 'Potassium (K)', placeholder: 'e.g., 43', icon: TestTube2, tooltip: 'Ratio of Potassium content in soil' },
    { name: 'temperature', label: 'Temperature (°C)', placeholder: 'e.g., 20.8', icon: Thermometer, tooltip: 'Temperature in degrees Celsius' },
    { name: 'humidity', label: 'Humidity (%)', placeholder: 'e.g., 82.0', icon: Droplets, tooltip: 'Relative humidity in percentage' },
    { name: 'ph', label: 'pH Level', placeholder: 'e.g., 6.5', icon: Leaf, tooltip: 'Soil pH value (0-14)' },
    { name: 'rainfall', label: 'Rainfall (mm)', placeholder: 'e.g., 202.9', icon: CloudRain, tooltip: 'Rainfall amount in millimeters' },
  ];

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={onSubmit}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fields.map((field) => (
          <InputField
            key={field.name}
            name={field.name}
            label={field.label}
            placeholder={field.placeholder}
            icon={field.icon}
            tooltip={field.tooltip}
            value={formData[field.name]}
            onChange={handleChange}
          />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-end space-y-4 sm:space-y-0 sm:space-x-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={onReset}
          disabled={isLoading}
          className="w-full sm:w-auto px-6 py-2.5 flex items-center justify-center text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto px-8 py-2.5 flex items-center justify-center text-white bg-nature-600 hover:bg-nature-700 disabled:opacity-70 disabled:cursor-not-allowed rounded-lg shadow-md hover:shadow-lg transition-all font-medium focus:outline-none focus:ring-2 focus:ring-nature-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 overflow-hidden relative group"
        >
          {!isLoading ? (
            <>
              <Sparkles className="w-4 h-4 mr-2 group-hover:animate-pulse" />
              Predict Crop
              <div className="absolute inset-0 h-full w-full bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          )}
        </button>
      </div>
    </motion.form>
  );
};

export default InputForm;
