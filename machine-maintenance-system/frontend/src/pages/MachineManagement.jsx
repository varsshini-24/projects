import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Search, Cpu, Calendar, AlertTriangle, Trash2, ShieldAlert, PlusCircle, Wrench, RefreshCw, X } from 'lucide-react';

export const MachineManagement = () => {
  const {
    machines,
    updateMachineStatus,
    deleteMachine,
    addMaintenanceJob,
    user,
    setCurrentView
  } = useContext(AppContext);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Modal State for raising a ticket
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [issueDescription, setIssueDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [techName, setTechName] = useState('R. Kumar');

  // Filtered Machines
  const filteredMachines = machines.filter((m) => {
    const matchesSearch =
      m.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.machineName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.type.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || m.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Pagination bounds
  const totalItems = filteredMachines.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMachines = filteredMachines.slice(startIndex, startIndex + itemsPerPage);

  // Status indicator colors
  const getStatusIndicator = (status) => {
    switch (status) {
      case 'Active':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Active
          </span>
        );
      case 'Under Maintenance':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-yellow-50 text-yellow-700 border border-yellow-200">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
            In Service
          </span>
        );
      case 'Inactive':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-50 text-slate-500 border border-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            Inactive
          </span>
        );
      default:
        return null;
    }
  };

  // Criticality tag colors
  const getCriticalityBadge = (level) => {
    switch (level) {
      case 'High':
        return 'text-red-700 bg-red-50 border-red-200';
      case 'Medium':
        return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'Low':
        return 'text-blue-700 bg-blue-50 border-blue-200';
      default:
        return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  // Open ticket modal
  const openTicketModal = (machine) => {
    setSelectedMachine(machine);
    setIssueDescription('');
    setPriority(machine.criticalityLevel);
    setTicketModalOpen(true);
  };

  // Handle raise ticket submit
  const handleRaiseTicket = (e) => {
    e.preventDefault();
    if (!issueDescription.trim()) return;

    addMaintenanceJob({
      machineId: selectedMachine.id,
      type: 'Corrective',
      issueDescription,
      priority,
      technicianName: techName,
    });

    setTicketModalOpen(false);
  };

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">Machine Fleet Inventory</h2>
          <p className="text-xs text-gray-400 font-bold mt-1">Manage and track your plant assets, service dates, and operation status.</p>
        </div>
        {(user?.role === 'Administrator' || user?.role === 'Maintenance Manager') && (
          <button
            onClick={() => setCurrentView('add-machine')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all cursor-pointer shadow-soft shrink-0"
          >
            <PlusCircle size={16} />
            <span>Register Machine</span>
          </button>
        )}
      </div>

      {/* Grid Controls (Search + Filters) */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by ID, name, or type..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-200/80 bg-slate-50/50 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-gray-700"
            />
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 border border-gray-150 p-1 rounded-xl bg-slate-50 overflow-x-auto w-full md:w-auto font-bold text-xs">
            {['All', 'Active', 'Under Maintenance', 'Inactive'].map((status) => (
              <button
                key={status}
                onClick={() => {
                  setStatusFilter(status);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg cursor-pointer transition-all whitespace-nowrap ${
                  statusFilter === status
                    ? 'bg-white text-blue-600 shadow-sm border border-slate-100'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {status} ({status === 'All' ? machines.length : machines.filter((m) => m.status === status).length})
              </button>
            ))}
          </div>
        </div>

        {/* Machine Inventory Table */}
        <div className="overflow-x-auto border border-gray-100 rounded-xl">
          <table className="w-full border-collapse text-left text-xs font-semibold">
            <thead>
              <tr className="bg-slate-50/80 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Asset ID & Name</th>
                <th className="py-4 px-6">Classification</th>
                <th className="py-4 px-6">Criticality</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Last Service</th>
                <th className="py-4 px-6">Next Service</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedMachines.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-gray-400 font-semibold bg-slate-50/10">
                    No machines found in this view.
                  </td>
                </tr>
              ) : (
                paginatedMachines.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* ID & Name */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-500">
                          <Cpu size={16} />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-extrabold text-gray-800 text-sm">{m.id}</span>
                          <span className="text-[10px] text-gray-400 font-bold tracking-tight mt-0.5">{m.machineName}</span>
                        </div>
                      </div>
                    </td>
                    {/* Classification */}
                    <td className="py-4 px-6 text-gray-500 font-medium">{m.type}</td>
                    {/* Criticality */}
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-bold border tracking-wide uppercase ${getCriticalityBadge(m.criticalityLevel)}`}>
                        <ShieldAlert size={10} />
                        {m.criticalityLevel}
                      </span>
                    </td>
                    {/* Status */}
                    <td className="py-4 px-6">{getStatusIndicator(m.status)}</td>
                    {/* Last Service */}
                    <td className="py-4 px-6 text-gray-500 font-medium">{m.lastServiceDate}</td>
                    {/* Next Service */}
                    <td className="py-4 px-6 text-gray-500 font-medium">{m.nextServiceDate}</td>
                    {/* Actions */}
                    <td className="py-3 px-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {/* Status Toggle Switcher */}
                        {m.status !== 'Under Maintenance' && (
                          <button
                            onClick={() => updateMachineStatus(m.id, m.status === 'Active' ? 'Inactive' : 'Active')}
                            className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-blue-600 rounded-lg cursor-pointer transition-colors"
                            title="Toggle Active/Inactive"
                          >
                            <RefreshCw size={14} />
                          </button>
                        )}
                        {/* Raise Work Order */}
                        {m.status !== 'Under Maintenance' && (
                          <button
                            onClick={() => openTicketModal(m)}
                            className="p-1.5 hover:bg-blue-50 text-blue-600 hover:text-blue-700 rounded-lg cursor-pointer transition-colors"
                            title="Flag Issue / Raise Work Order"
                          >
                            <Wrench size={14} />
                          </button>
                        )}
                        {/* Delete Machine */}
                        {(user?.role === 'Administrator' || user?.role === 'Maintenance Manager') && (
                          <button
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to delete ${m.machineName}?`)) {
                                deleteMachine(m.id);
                              }
                            }}
                            className="p-1.5 hover:bg-red-50 text-red-600 hover:text-red-700 rounded-lg cursor-pointer transition-colors"
                            title="Delete Machine"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-gray-150 text-slate-400 font-bold text-xs select-none">
          <span>
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} machines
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

      {/* Ticket Creator Modal */}
      {ticketModalOpen && selectedMachine && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4 select-none animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-premium overflow-hidden border border-slate-100">
            <div className="bg-blue-900/95 p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Wrench size={18} className="text-blue-300" />
                <h3 className="font-bold text-base">Raise Corrective Maintenance Ticket</h3>
              </div>
              <button
                onClick={() => setTicketModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleRaiseTicket} className="p-6 space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Selected Asset</span>
                  <span className="text-sm font-extrabold text-gray-800">{selectedMachine.id} — {selectedMachine.machineName}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${getCriticalityBadge(selectedMachine.criticalityLevel)}`}>
                  {selectedMachine.criticalityLevel.toUpperCase()}
                </span>
              </div>

              {/* Issue Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Issue Description</label>
                <textarea
                  required
                  rows="3"
                  placeholder="Describe the anomalies, heating issues, error codes, or physical damages..."
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-xl text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 font-medium text-gray-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Priority */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Ticket Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl bg-slate-50/50 text-sm font-medium focus:outline-none focus:border-blue-500"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                {/* Technician */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Assign Technician</label>
                  <select
                    value={techName}
                    onChange={(e) => setTechName(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl bg-slate-50/50 text-sm font-medium focus:outline-none focus:border-blue-500"
                  >
                    <option value="R. Kumar">R. Kumar</option>
                    <option value="P. Sharma">P. Sharma</option>
                    <option value="A. James">A. James</option>
                    <option value="M. Vasuki">M. Vasuki</option>
                    <option value="S. Kumar">S. Kumar</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setTicketModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-500 font-bold rounded-xl text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-sm shadow-soft cursor-pointer"
                >
                  Raise Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default MachineManagement;
