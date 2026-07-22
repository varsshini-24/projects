import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, AlertCircle, Calendar, RefreshCw } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const ActivityTimeline = () => {
  const { activityTimeline } = useContext(AppContext);

  // Helper to render colored icons based on timeline entry type
  const getTimelineIcon = (type) => {
    switch (type) {
      case 'completed':
        return {
          icon: Check,
          colorClass: 'bg-green-100 text-green-600 border-green-200',
          dotColor: 'bg-green-500',
        };
      case 'added':
        return {
          icon: Plus,
          colorClass: 'bg-blue-100 text-blue-600 border-blue-200',
          dotColor: 'bg-blue-500',
        };
      case 'flagged':
        return {
          icon: AlertCircle,
          colorClass: 'bg-red-100 text-red-600 border-red-200',
          dotColor: 'bg-red-500',
        };
      case 'scheduled':
        return {
          icon: Calendar,
          colorClass: 'bg-purple-100 text-purple-600 border-purple-200',
          dotColor: 'bg-purple-500',
        };
      default:
        return {
          icon: RefreshCw,
          colorClass: 'bg-slate-100 text-slate-600 border-slate-200',
          dotColor: 'bg-slate-500',
        };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-6">
        <RefreshCw className="text-blue-600 animate-spin-gear" size={18} />
        <h3 className="font-bold text-gray-800 text-sm">Recent Activity</h3>
      </div>

      {activityTimeline.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs text-gray-400 font-medium py-12">
          No recent activity logs.
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex-grow relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2.5 before:bottom-2.5 before:w-0.5 before:bg-slate-100"
        >
          {activityTimeline.map((activity, idx) => {
            const meta = getTimelineIcon(activity.type);
            const IconComponent = meta.icon;

            return (
              <motion.div
                variants={itemVariants}
                key={activity.id || idx}
                className="relative flex gap-4 text-xs select-none"
              >
                {/* Visual Timeline Dot Node */}
                <span className={`absolute -left-6 top-1.5 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center shadow-sm z-10 ${meta.dotColor}`} />

                {/* Left side card block */}
                <div className={`p-1 rounded-xl shrink-0 border flex items-center justify-center w-8 h-8 ${meta.colorClass}`}>
                  <IconComponent size={14} />
                </div>

                {/* Right side description block */}
                <div className="flex-1 bg-slate-50/50 hover:bg-slate-50 border border-gray-100 rounded-xl p-3.5 space-y-1 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="font-bold text-gray-800 text-sm leading-tight">
                      {activity.title}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold sm:text-right shrink-0">
                      {activity.time}
                    </span>
                  </div>
                  <p className="text-gray-500 font-semibold leading-relaxed text-xs">
                    {activity.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};
export default ActivityTimeline;
