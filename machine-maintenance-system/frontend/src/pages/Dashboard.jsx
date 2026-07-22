import React, { useContext } from 'react';
import { Cpu, CheckCircle2, AlertTriangle, Calendar, Settings, FileSpreadsheet, PlusCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { StatCard } from '../components/StatCard';
import { MaintenanceActivityChart, MachineStatusChart } from '../components/ChartCard';
import { MaintenanceJobsTable } from '../components/Table';
import { UpcomingServices } from '../components/UpcomingServices';
import { ActivityTimeline } from '../components/Timeline';

export const Dashboard = () => {
  const {
    machines,
    maintenanceJobs,
    upcomingServices,
    setCurrentView,
    addToast
  } = useContext(AppContext);

  // Dynamic calculations from context databases
  const totalMachines = machines.length;
  const activeMachines = machines.filter((m) => m.status === 'Active').length;
  const maintMachines = machines.filter((m) => m.status === 'Under Maintenance').length;
  const completedJobs = maintenanceJobs.filter((j) => j.status === 'Completed').length;
  const upcomingCount = upcomingServices.length;

  const handleExport = () => {
    addToast("Exporting data as CSV...", "info");
    setTimeout(() => {
      addToast("MMMS_Data_Export.csv downloaded successfully!", "success");
    }, 1000);
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Actions Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-soft">
        <div>
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">Dashboard Overview</h2>
          <div className="flex items-center gap-1.5 text-xs text-gray-400 font-bold mt-1">
            <span className="hover:text-blue-600 cursor-pointer" onClick={() => handleNavigate('dashboard')}>Home</span>
            <span>/</span>
            <span className="text-gray-500">Dashboard</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-200/80 hover:bg-slate-50 text-gray-600 font-bold rounded-xl text-sm transition-all duration-150 cursor-pointer shadow-sm bg-white"
          >
            <FileSpreadsheet size={16} />
            <span>Export</span>
          </button>
          <button
            onClick={() => handleNavigate('add-machine')}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all duration-150 cursor-pointer shadow-soft"
          >
            <PlusCircle size={16} />
            <span>Add Machine</span>
          </button>
        </div>
      </div>

      {/* Top 5 Stat Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          icon={Cpu}
          value={totalMachines}
          title="Total Machines"
          statusText="— All facilities"
          colorTheme="blue"
          onClick={() => handleNavigate('machines')}
        />
        <StatCard
          icon={CheckCircle2}
          value={activeMachines}
          title="Active Machines"
          statusText="↑ 3 this week"
          colorTheme="green"
          onClick={() => handleNavigate('machines')}
        />
        <StatCard
          icon={AlertTriangle}
          value={maintMachines}
          title="Under Maintenance"
          statusText="↑ 2 new today"
          colorTheme="yellow"
          onClick={() => handleNavigate('maintenance')}
        />
        <StatCard
          icon={CheckCircle2}
          value={completedJobs}
          title="Completed Jobs"
          statusText="↑ 12 this month"
          colorTheme="purple"
          onClick={() => handleNavigate('history')}
        />
        <StatCard
          icon={Calendar}
          value={upcomingCount}
          title="Upcoming Services"
          statusText="— Next 7 days"
          colorTheme="cyan"
          onClick={() => handleNavigate('maintenance')}
        />
      </div>

      {/* Middle Section: Line & Doughnut Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MaintenanceActivityChart completedCount={completedJobs} />
        </div>
        <div>
          <MachineStatusChart machines={machines} />
        </div>
      </div>

      {/* Bottom Section: Jobs Table (Left) and Upcoming Services & Activity Timeline (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MaintenanceJobsTable limit={5} showViewAll={true} />
        </div>
        <div className="space-y-6">
          <UpcomingServices />
          <ActivityTimeline />
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
