import React, { useContext } from 'react';
import { Calendar, ChevronRight, User, AlertCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const UpcomingServices = () => {
  const { upcomingServices, setCurrentView } = useContext(AppContext);

  // Styling helper for priorities
  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Low':
        return 'bg-green-50 text-green-700 border-green-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const handleViewAll = () => {
    setCurrentView('maintenance');
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Calendar className="text-blue-600" size={18} />
          <h3 className="font-bold text-gray-800 text-sm">Upcoming Services</h3>
        </div>
        <button
          onClick={handleViewAll}
          className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
        >
          <span>View all</span>
          <ChevronRight size={12} />
        </button>
      </div>

      {/* Services List Cards */}
      <div className="flex-1 space-y-4">
        {upcomingServices.length === 0 ? (
          <div className="flex items-center justify-center text-xs text-gray-400 font-medium py-12">
            No upcoming maintenance scheduled.
          </div>
        ) : (
          upcomingServices.map((service) => {
            const dateParts = service.date.split(' ');
            const day = dateParts[0] || '01';
            const month = dateParts[1] || 'Jul';

            return (
              <div
                key={service.id}
                className="flex items-center gap-4 p-4 border border-gray-50 bg-slate-50/20 rounded-xl hover:bg-slate-50 hover:border-gray-100 transition-all select-none"
              >
                {/* Date badge */}
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex flex-col items-center justify-center shadow-sm shrink-0">
                  <span className="text-base font-extrabold text-gray-800 leading-none">{day}</span>
                  <span className="text-[9px] font-bold text-red-500 uppercase tracking-widest mt-1">
                    {month}
                  </span>
                </div>

                {/* Info block */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-gray-800 truncate leading-snug">
                    {service.machineName}
                  </h4>
                  <div className="flex items-center gap-3 text-[10px] text-gray-400 font-semibold mt-1">
                    <span className="truncate">{service.type}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="truncate flex items-center gap-0.5">
                      <User size={10} /> {service.tech.replace('Tech: ', '')}
                    </span>
                  </div>
                </div>

                {/* Priority Badge */}
                <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg border tracking-wider shrink-0 ${getPriorityStyle(service.priority)}`}>
                  {service.priority.toUpperCase()}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
export default UpcomingServices;
