import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Wrench, Calendar, Clock, AlertCircle, PlusCircle, CheckCircle2, UserCheck, X } from 'lucide-react';

export const MaintenanceList = () => {
  const {
    maintenanceJobs,
    assignTechnician,
    completeJob,
    user,
    machines,
    addMaintenanceJob
  } = useContext(AppContext);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  // Ticket creation states
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState('');
  const [ticketType, setTicketType] = useState('Preventive');
  const [description, setDescription] = useState('');
  const [assignedTech, setAssignedTech] = useState('');
  const [priority, setPriority] = useState('Medium');

  // Resolve Ticket states
  const [resolveModalOpen, setResolveModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [repairCost, setRepairCost] = useState('150');

  // Filter out Completed jobs (show only active ones)
  const activeJobs = maintenanceJobs.filter((job) => job.status !== 'Completed');

  // Search Filter
  const filteredJobs = activeJobs.filter((job) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      job.id.toLowerCase().includes(term) ||
      job.machineId.toLowerCase().includes(term) ||
      job.issueDescription.toLowerCase().includes(term) ||
      job.technicianName.toLowerCase().includes(term);

    const matchesTab = activeTab === 'All' || job.status === activeTab;

    return matchesSearch && matchesTab;
  });

  // Open Resolve dialog
  const openResolveModal = (id) => {
    setSelectedJobId(id);
    setRepairCost('150');
    setResolveModalOpen(true);
  };

  // Submit resolve cost
  const handleResolveSubmit = (e) => {
    e.preventDefault();
    const cost = parseFloat(repairCost) || 0;
    completeJob(selectedJobId, cost);
    setResolveModalOpen(false);
  };

  // Submit new ticket
  const handleCreateTicket = (e) => {
    e.preventDefault();
    if (!selectedMachine || !description.trim()) return;

    addMaintenanceJob({
      machineId: selectedMachine,
      type: ticketType,
      issueDescription: description,
      technicianName: assignedTech,
      priority,
    });

    setCreateModalOpen(false);
    setSelectedMachine('');
    setDescription('');
    setAssignedTech('');
  };

  // Badge styling
  const getStatusBadge = (status) => {
    switch (status) {
      case 'In Progress':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Scheduled':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Overdue':
        return 'bg-red-50 text-red-700 border-red-200 animate-pulse';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'High':
        return 'text-red-700 bg-red-50 border-red-200';
      case 'Medium':
        return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'Low':
        return 'text-green-700 bg-green-50 border-green-200';
      default:
        return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Panel */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">Active Maintenance Orders</h2>
          <p className="text-xs text-gray-400 font-bold mt-1">
            Dispatch technicians, update statuses, and log diagnostics for operational failures.
          </p>
        </div>
        {(user?.role === 'Administrator' || user?.role === 'Maintenance Manager') && (
          <button
            onClick={() => setCreateModalOpen(true)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all cursor-pointer shadow-soft shrink-0"
          >
            <PlusCircle size={16} />
            <span>Raise Work Order</span>
          </button>
        )}
      </div>

      {/* Grid Controls (Search + Tabs) */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search active orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 border border-gray-200/80 bg-slate-50/50 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium text-gray-700"
            />
            <Wrench size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          {/* Filter Status Tabs */}
          <div className="flex items-center gap-1.5 border border-gray-150 p-1 rounded-xl bg-slate-50 w-full md:w-auto font-bold text-xs">
            {['All', 'In Progress', 'Scheduled', 'Overdue'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg cursor-pointer transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-white text-blue-600 shadow-sm border border-slate-100'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {tab} ({tab === 'All' ? activeJobs.length : activeJobs.filter((j) => j.status === tab).length})
              </button>
            ))}
          </div>
        </div>

        {/* Tickets Grid list */}
        {filteredJobs.length === 0 ? (
          <div className="text-center text-gray-400 font-semibold py-12 bg-slate-50/10 border border-dashed border-gray-200 rounded-xl">
            No active maintenance orders found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-soft hover:shadow-premium hover:border-gray-200 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Card Header (WO and Priority) */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-blue-900">{job.id}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-lg border tracking-wide uppercase ${getPriorityStyle(job.priority)}`}>
                      {job.priority} Priority
                    </span>
                  </div>

                  {/* Machine details */}
                  <div>
                    <h4 className="font-extrabold text-gray-800 text-sm">{job.machineId}</h4>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{job.type} Maintenance</span>
                  </div>

                  {/* Description Box */}
                  <p className="text-xs font-semibold text-gray-500 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100/50">
                    {job.issueDescription}
                  </p>
                </div>

                {/* Card Footer actions */}
                <div className="border-t border-gray-50 pt-4 mt-5 flex items-center justify-between gap-3 text-xs select-none">
                  {/* Status badge and Date */}
                  <div className="flex flex-col gap-1">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(job.status)}`}>
                      {job.status}
                    </span>
                    <span className="text-[9px] text-gray-400 font-semibold">{job.date}</span>
                  </div>

                  {/* Technician Selector & Actions */}
                  <div className="flex items-center gap-2">
                    {job.status === 'Scheduled' && (user?.role === 'Administrator' || user?.role === 'Maintenance Manager') ? (
                      <select
                        onChange={(e) => assignTechnician(job.id, e.target.value)}
                        className="p-1.5 border border-gray-250 bg-slate-50 hover:bg-white text-[10px] font-bold rounded-lg focus:outline-none transition-colors"
                        defaultValue=""
                      >
                        <option value="" disabled>Assign Tech</option>
                        <option value="R. Kumar">R. Kumar</option>
                        <option value="P. Sharma">P. Sharma</option>
                        <option value="A. James">A. James</option>
                        <option value="M. Vasuki">M. Vasuki</option>
                        <option value="S. Kumar">S. Kumar</option>
                      </select>
                    ) : (
                      <div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100/80">
                        <span>Tech: {job.technicianName}</span>
                      </div>
                    )}

                    {/* Mark Completed button */}
                    {job.status !== 'Scheduled' && (user?.role === 'Technician' || user?.role === 'Administrator' || user?.role === 'Maintenance Manager') && (
                      <button
                        onClick={() => openResolveModal(job.id)}
                        className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold flex items-center gap-1 shadow-sm transition-all hover:scale-[1.02] cursor-pointer"
                      >
                        <CheckCircle2 size={12} />
                        <span>Resolve</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Ticket Resolution Modal */}
      {resolveModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4 select-none">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-premium overflow-hidden border border-slate-100">
            <div className="bg-green-800 p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 size={18} className="text-green-300" />
                <h3 className="font-bold text-base">Close Maintenance Ticket</h3>
              </div>
              <button
                onClick={() => setResolveModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleResolveSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Maintenance Repair Cost ($)</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={repairCost}
                  onChange={(e) => setRepairCost(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-xl text-sm bg-slate-50 focus:bg-white focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/10 font-medium text-gray-700"
                  placeholder="e.g. 150"
                />
                <span className="text-[10px] text-gray-400 font-bold block mt-1">Logs spare parts and labor invoices.</span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setResolveModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-500 font-bold rounded-xl text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm shadow-soft cursor-pointer"
                >
                  Complete Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Raise Ticket Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4 select-none">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-premium overflow-hidden border border-slate-100">
            <div className="bg-blue-900/95 p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Wrench size={18} className="text-blue-300" />
                <h3 className="font-bold text-base">Schedule Work Order</h3>
              </div>
              <button
                onClick={() => setCreateModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Machine Selection */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Select Machine</label>
                  <select
                    required
                    value={selectedMachine}
                    onChange={(e) => setSelectedMachine(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl bg-slate-50/50 text-sm font-medium focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Choose Asset</option>
                    {machines.map((m) => (
                      <option key={m.id} value={m.id}>{m.id} — {m.machineName}</option>
                    ))}
                  </select>
                </div>

                {/* Ticket Type */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Maintenance Type</label>
                  <select
                    value={ticketType}
                    onChange={(e) => setTicketType(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl bg-slate-50/50 text-sm font-medium focus:outline-none focus:border-blue-500"
                  >
                    <option value="Preventive">Preventive</option>
                    <option value="Corrective">Corrective</option>
                    <option value="Inspection">Inspection</option>
                    <option value="Lubrication">Lubrication</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Issue Description</label>
                <textarea
                  required
                  rows="3"
                  placeholder="Details of instructions, problems or monthly checks..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-xl text-sm bg-slate-50/50 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 font-medium text-gray-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Priority */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Priority</label>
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

                {/* Tech assignment */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Assign Technician</label>
                  <select
                    value={assignedTech}
                    onChange={(e) => setAssignedTech(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl bg-slate-50/50 text-sm font-medium focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Leave Unassigned (Scheduled)</option>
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
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-500 font-bold rounded-xl text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-soft cursor-pointer"
                >
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default MaintenanceList;
