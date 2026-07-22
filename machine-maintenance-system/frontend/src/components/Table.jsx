import React, { useContext, useState } from 'react';
import { Search, Wrench, ChevronRight, User } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const MaintenanceJobsTable = ({ limit = 5, showViewAll = true }) => {
  const { maintenanceJobs, setCurrentView, completeJob, user } = useContext(AppContext);
  const [localSearch, setLocalSearch] = useState('');

  // Handle navigate to all maintenance tickets
  const handleViewAll = () => {
    setCurrentView('maintenance');
  };

  // Filter jobs based on search query
  const filteredJobs = maintenanceJobs.filter((job) => {
    const term = localSearch.toLowerCase();
    return (
      job.machineId.toLowerCase().includes(term) ||
      job.type.toLowerCase().includes(term) ||
      job.technicianName.toLowerCase().includes(term) ||
      job.status.toLowerCase().includes(term)
    );
  });

  // Limit display size
  const displayJobs = limit ? filteredJobs.slice(0, limit) : filteredJobs;

  // Status Badge styling helper
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Completed
          </span>
        );
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            In Progress
          </span>
        );
      case 'Scheduled':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            Scheduled
          </span>
        );
      case 'Overdue':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            Overdue
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200">
            {status}
          </span>
        );
    }
  };

  // Avatar helper
  const getAvatarInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="bg-white rounded-2xl shadow-soft border border-gray-100 flex flex-col h-full overflow-hidden">
      {/* Table Header controls */}
      <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <Wrench className="text-blue-600" size={18} />
          <h3 className="font-bold text-gray-800 text-sm">Recent Maintenance Jobs</h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search table..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 border border-gray-200/80 bg-slate-50/50 rounded-xl text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-gray-600"
            />
          </div>
          {showViewAll && (
            <button
              onClick={handleViewAll}
              className="px-4 py-1.5 border border-blue-200 text-blue-600 font-bold rounded-xl text-xs hover:bg-blue-50 hover:border-blue-300 transition-all flex items-center gap-1 cursor-pointer shrink-0"
            >
              <span>View All</span>
              <ChevronRight size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Table Grid Wrapper */}
      <div className="flex-1 overflow-x-auto min-h-[300px]">
        <table className="w-full border-collapse text-left text-xs font-semibold">
          <thead>
            <tr className="bg-slate-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
              <th className="py-4 px-6">Machine</th>
              <th className="py-4 px-6">Type</th>
              <th className="py-4 px-6">Technician</th>
              <th className="py-4 px-6">Status</th>
              <th className="py-4 px-6">Date</th>
              {user?.role === 'Technician' || user?.role === 'Administrator' || user?.role === 'Maintenance Manager' ? (
                <th className="py-4 px-6 text-center">Actions</th>
              ) : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-gray-700">
            {displayJobs.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-12 text-center text-gray-400 font-medium bg-slate-50/10">
                  No maintenance records match your search criteria.
                </td>
              </tr>
            ) : (
              displayJobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50/50 transition-colors">
                  {/* Machine */}
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800 text-sm">{job.machineId}</span>
                      <span className="text-[10px] text-gray-400 font-semibold mt-0.5">Cream Blending</span>
                    </div>
                  </td>
                  {/* Type */}
                  <td className="py-4 px-6 text-gray-500 font-medium">{job.type}</td>
                  {/* Tech */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-[9px] border border-slate-200">
                        {getAvatarInitials(job.technicianName)}
                      </div>
                      <span className="text-gray-700">{job.technicianName}</span>
                    </div>
                  </td>
                  {/* Status */}
                  <td className="py-4 px-6">{getStatusBadge(job.status)}</td>
                  {/* Date */}
                  <td className="py-4 px-6 text-gray-500 font-medium">{job.date}</td>
                  {/* Actions (Complete Job inline simulation) */}
                  {(user?.role === 'Technician' || user?.role === 'Administrator' || user?.role === 'Maintenance Manager') && (
                    <td className="py-3 px-6 text-center">
                      {job.status !== 'Completed' ? (
                        <button
                          onClick={() => completeJob(job.id)}
                          className="px-2.5 py-1 text-[10px] font-bold text-green-600 bg-green-50 border border-green-200 hover:bg-green-100 hover:border-green-300 rounded-lg cursor-pointer transition-colors"
                        >
                          Resolve
                        </button>
                      ) : (
                        <span className="text-gray-400 text-[10px] font-bold">Closed</span>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* Table Footer */}
      <div className="p-4 bg-slate-50 border-t border-gray-100 flex items-center justify-between text-slate-400 font-bold text-[10px]">
        <span>Showing {displayJobs.length} of {filteredJobs.length} records</span>
        {filteredJobs.length > limit && showViewAll && (
          <button 
            onClick={handleViewAll} 
            className="text-blue-600 hover:underline cursor-pointer"
          >
            View all maintenance →
          </button>
        )}
      </div>
    </div>
  );
};
