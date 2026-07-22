import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { History, Search, FileText, DollarSign, Activity, CreditCard } from 'lucide-react';

export const MaintenanceHistory = () => {
  const { maintenanceJobs } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter completed jobs only
  const completedJobs = maintenanceJobs.filter((job) => job.status === 'Completed');

  // Filter results by search query
  const filteredJobs = completedJobs.filter((job) => {
    const term = searchTerm.toLowerCase();
    return (
      job.id.toLowerCase().includes(term) ||
      job.machineId.toLowerCase().includes(term) ||
      job.issueDescription.toLowerCase().includes(term) ||
      job.technicianName.toLowerCase().includes(term) ||
      job.type.toLowerCase().includes(term)
    );
  });

  // Calculate quick metrics
  const totalJobsCount = completedJobs.length;
  const totalRepairCost = completedJobs.reduce((acc, job) => acc + (job.repairCost || 0), 0);
  const averageCost = totalJobsCount > 0 ? (totalRepairCost / totalJobsCount).toFixed(2) : 0;

  // Pagination bounds
  const totalItems = filteredJobs.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = filteredJobs.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft">
        <h2 className="text-xl font-bold text-gray-800 tracking-tight">Maintenance History Logs</h2>
        <p className="text-xs text-gray-400 font-bold mt-1">Archived log sheets of fully resolved work orders, calibrations, and repairs.</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total Closed Orders</span>
            <span className="text-2xl font-extrabold text-gray-800">{totalJobsCount} Jobs</span>
          </div>
          <div className="w-12 h-12 bg-green-50 border border-green-100 text-green-600 rounded-xl flex items-center justify-center">
            <FileText size={20} />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total Repair Invoice</span>
            <span className="text-2xl font-extrabold text-gray-800">${totalRepairCost.toLocaleString()}</span>
          </div>
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
            <DollarSign size={20} />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Avg. Cost Per Repair</span>
            <span className="text-2xl font-extrabold text-gray-800">${averageCost}</span>
          </div>
          <div className="w-12 h-12 bg-purple-50 border border-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
            <CreditCard size={20} />
          </div>
        </div>
      </div>

      {/* Grid Controls (Search + Table) */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search history by serial, tech, or type..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-200/80 bg-slate-50/50 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-gray-700"
            />
          </div>
          
          <div className="text-xs text-gray-400 font-bold">
            Filter status: <span className="text-green-600">COMPLETED</span> only
          </div>
        </div>

        {/* History Table */}
        <div className="overflow-x-auto border border-gray-100 rounded-xl">
          <table className="w-full border-collapse text-left text-xs font-semibold">
            <thead>
              <tr className="bg-slate-50/80 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Order ID</th>
                <th className="py-4 px-6">Machine</th>
                <th className="py-4 px-6">Type</th>
                <th className="py-4 px-6">Issue Diagnostics</th>
                <th className="py-4 px-6">Assigned Tech</th>
                <th className="py-4 px-6">Repair Cost</th>
                <th className="py-4 px-6">Closure Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedJobs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-gray-400 font-semibold bg-slate-50/10">
                    No historical logs found.
                  </td>
                </tr>
              ) : (
                paginatedJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Order ID */}
                    <td className="py-4 px-6 font-extrabold text-blue-900">{job.id}</td>
                    {/* Machine ID */}
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-extrabold text-gray-800 text-sm">{job.machineId}</span>
                        <span className="text-[10px] text-gray-400 font-bold tracking-tight mt-0.5">Cream Blending</span>
                      </div>
                    </td>
                    {/* Type */}
                    <td className="py-4 px-6 text-gray-500 font-medium">{job.type}</td>
                    {/* Diagnostics */}
                    <td className="py-4 px-6 max-w-xs truncate text-gray-500 font-medium" title={job.issueDescription}>
                      {job.issueDescription}
                    </td>
                    {/* Tech */}
                    <td className="py-4 px-6 font-semibold text-gray-700">{job.technicianName}</td>
                    {/* Repair Cost */}
                    <td className="py-4 px-6 text-gray-800 font-bold">${job.repairCost || 0}</td>
                    {/* Resolution Date */}
                    <td className="py-4 px-6 text-gray-500 font-medium">{job.repairDate || job.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-gray-150 text-slate-400 font-bold text-xs select-none">
          <span>
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} logs
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent font-medium cursor-pointer"
            >
              Previous
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => handlePageChange(i + 1)}
                className={`w-8 h-8 rounded-lg border font-bold cursor-pointer ${
                  currentPage === i + 1
                    ? 'bg-blue-600 text-white border-blue-600 shadow-soft'
                    : 'border-gray-200 hover:bg-slate-50 text-gray-500'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent font-medium cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MaintenanceHistory;
