import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

const InputField = ({ label, name, type = "number", placeholder, value, onChange, icon: Icon, tooltip }) => {
  const [showTooltip, setShowTooltip] = React.useState(false);

  return (
    <div className="flex flex-col space-y-2 relative">
      <div className="flex items-center justify-between">
        <label htmlFor={name} className="flex items-center text-sm font-medium text-slate-700 dark:text-slate-300">
          {Icon && <Icon className="w-4 h-4 mr-2 text-nature-600" />}
          {label}
        </label>
        {tooltip && (
          <div className="relative">
            <button
              type="button"
              className="text-slate-400 hover:text-nature-500 transition-colors focus:outline-none"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              onClick={() => setShowTooltip(!showTooltip)}
            >
              <Info className="w-4 h-4" />
            </button>
            {showTooltip && (
              <div className="absolute right-0 bottom-full mb-2 w-48 p-2 text-xs text-white bg-slate-800 dark:bg-slate-700 rounded-md shadow-lg z-10">
                {tooltip}
                <div className="absolute bottom-[-4px] right-2 w-2 h-2 bg-slate-800 dark:bg-slate-700 transform rotate-45"></div>
              </div>
            )}
          </div>
        )}
      </div>
      <input
        id={name}
        name={name}
        type={type}
        step="any"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-nature-500 focus:border-nature-500 transition-all duration-200 text-slate-900 dark:text-slate-100 placeholder-slate-400"
      />
    </div>
  );
};

export default InputField;
