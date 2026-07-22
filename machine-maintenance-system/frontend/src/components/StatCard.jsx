import React from 'react';
import { motion } from 'framer-motion';

export const StatCard = ({ icon: Icon, value, title, statusText, colorTheme = 'blue', onClick }) => {
  
  // Theme styles based on colors
  const themeStyles = {
    blue: {
      bgIcon: 'bg-blue-50 text-blue-600 border-blue-100',
      accent: 'border-l-4 border-l-blue-500',
      progress: 'bg-blue-500',
    },
    green: {
      bgIcon: 'bg-green-50 text-green-600 border-green-100',
      accent: 'border-l-4 border-l-green-500',
      progress: 'bg-green-500',
    },
    yellow: {
      bgIcon: 'bg-yellow-50 text-yellow-600 border-yellow-100',
      accent: 'border-l-4 border-l-yellow-500',
      progress: 'bg-yellow-500',
    },
    purple: {
      bgIcon: 'bg-purple-50 text-purple-600 border-purple-100',
      accent: 'border-l-4 border-l-purple-500',
      progress: 'bg-purple-500',
    },
    cyan: {
      bgIcon: 'bg-cyan-50 text-cyan-600 border-cyan-100',
      accent: 'border-l-4 border-l-cyan-500',
      progress: 'bg-cyan-500',
    },
  };

  const style = themeStyles[colorTheme] || themeStyles.blue;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={onClick}
      className={`bg-white rounded-2xl p-6 shadow-soft flex items-center justify-between border border-gray-100 transition-all select-none ${style.accent} ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="space-y-2 flex-grow">
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block">
          {title}
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-gray-800 tracking-tight">
            {value}
          </span>
        </div>
        <p className="text-xs font-semibold text-gray-500 flex items-center gap-1">
          {statusText}
        </p>
      </div>

      <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${style.bgIcon} shadow-sm shrink-0`}>
        <Icon size={24} />
      </div>
    </motion.div>
  );
};
