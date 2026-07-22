import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const ToastContainer = () => {
  const { toasts } = useContext(AppContext);

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let bgColor = 'bg-white border-blue-200 text-blue-900';
          let Icon = Info;
          let iconColor = 'text-blue-500';

          if (toast.type === 'success') {
            bgColor = 'bg-white border-green-200 text-green-900';
            Icon = CheckCircle;
            iconColor = 'text-green-500';
          } else if (toast.type === 'warning') {
            bgColor = 'bg-white border-red-200 text-red-900';
            Icon = AlertCircle;
            iconColor = 'text-red-500';
          } else if (toast.type === 'info') {
            bgColor = 'bg-white border-sky-200 text-sky-900';
            Icon = Info;
            iconColor = 'text-sky-500';
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              className={`pointer-events-auto flex items-center p-4 border rounded-2xl shadow-premium ${bgColor} overflow-hidden`}
              layout
            >
              <div className={`mr-3 p-1 rounded-lg bg-slate-50 ${iconColor}`}>
                <Icon size={20} />
              </div>
              <div className="flex-1 text-sm font-medium pr-2">
                {toast.message}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
