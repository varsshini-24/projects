import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Cpu,
  Plus,
  Wrench,
  History,
  User,
  LogOut,
  ChevronDown,
  ChevronUp,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const Sidebar = () => {
  const {
    currentView,
    setCurrentView,
    sidebarCollapsed,
    setSidebarCollapsed,
    user,
    logoutUser,
    maintenanceJobs
  } = useContext(AppContext);

  // Track expanded submenus
  const [machinesExpanded, setMachinesExpanded] = useState(true);
  const [maintenanceExpanded, setMaintenanceExpanded] = useState(true);

  // Active ticket count (e.g., tickets currently In Progress, Scheduled, Overdue)
  const activeTicketsCount = maintenanceJobs.filter(
    (job) => job.status !== 'Completed'
  ).length;

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      logoutUser();
    }
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  // Nav Item helper
  const NavItem = ({ label, icon: Icon, view, badge }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => handleNavigate(view)}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer ${
          isActive
            ? 'bg-blue-600 text-white shadow-soft'
            : 'text-slate-300 hover:bg-slate-800/40 hover:text-white'
        }`}
      >
        <div className="flex items-center gap-3">
          <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
          {!sidebarCollapsed && <span>{label}</span>}
        </div>
        {!sidebarCollapsed && badge !== undefined && badge > 0 && (
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}`}>
            {badge}
          </span>
        )}
      </button>
    );
  };

  return (
    <aside
      className={`bg-[#0f1d3a] border-r border-slate-800/50 flex flex-col transition-all duration-300 min-h-screen text-slate-300 select-none ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Header Logo Section */}
      <div className="p-4 border-b border-slate-800/60 flex items-center justify-between gap-3 h-[73px]">
        {!sidebarCollapsed ? (
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center border border-blue-500/30">
              <Settings className="text-white animate-spin-gear" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white leading-none text-[15px]">Cheran Beauty Care</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">MMMS Portal</span>
            </div>
          </div>
        ) : (
          <div className="mx-auto w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center border border-blue-500/30">
            <Settings className="text-white animate-spin-gear" size={20} />
          </div>
        )}
      </div>

      {/* Sidebar Items */}
      <div className="flex-1 px-3 py-6 space-y-6 overflow-y-auto">
        {/* Main Section */}
        <div>
          {!sidebarCollapsed && (
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2">Main</p>
          )}
          <NavItem label="Dashboard" icon={LayoutDashboard} view="dashboard" />
        </div>

        {/* Machines Submenu */}
        <div>
          {!sidebarCollapsed ? (
            <div className="flex items-center justify-between px-4 mb-2">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Machines</p>
              <button
                onClick={() => setMachinesExpanded(!machinesExpanded)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                {machinesExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            </div>
          ) : (
            <div className="w-full h-px bg-slate-800/50 my-4" />
          )}

          {(!sidebarCollapsed ? machinesExpanded : true) && (
            <div className="space-y-1 mt-1">
              <NavItem label="Machine Management" icon={Cpu} view="machines" />
              <NavItem label="Add Machine" icon={Plus} view="add-machine" />
            </div>
          )}
        </div>

        {/* Maintenance Submenu */}
        <div>
          {!sidebarCollapsed ? (
            <div className="flex items-center justify-between px-4 mb-2">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Maintenance</p>
              <button
                onClick={() => setMaintenanceExpanded(!maintenanceExpanded)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                {maintenanceExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            </div>
          ) : (
            <div className="w-full h-px bg-slate-800/50 my-4" />
          )}

          {(!sidebarCollapsed ? maintenanceExpanded : true) && (
            <div className="space-y-1 mt-1">
              <NavItem label="Maintenance" icon={Wrench} view="maintenance" badge={activeTicketsCount} />
              <NavItem label="History" icon={History} view="history" />
            </div>
          )}
        </div>

        {/* Account Section */}
        <div>
          {!sidebarCollapsed ? (
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2">Account</p>
          ) : (
            <div className="w-full h-px bg-slate-800/50 my-4" />
          )}
          <div className="space-y-1">
            <NavItem label="User Profile" icon={User} view="profile" />
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-all duration-150 cursor-pointer"
            >
              <LogOut size={18} />
              {!sidebarCollapsed && <span>Logout</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Profile Widget */}
      {user && (
        <div className="p-4 border-t border-slate-800/60 bg-slate-900/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-soft border border-blue-500/20 text-sm">
              {user.avatar || 'U'}
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-white truncate">{user.username}</span>
                <span className="text-xs text-slate-400 truncate">{user.role}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
