import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Activity, Cpu } from 'lucide-react';

// 1. Maintenance Activity Line Chart
export const MaintenanceActivityChart = ({ completedCount = 56, scheduledCount = 29 }) => {
  // Mock data for the last 7 days matching the screenshot's dates
  const data = [
    { name: 'Mon', Completed: 7, Scheduled: 12 },
    { name: 'Tue', Completed: 12, Scheduled: 5 },
    { name: 'Wed', Completed: 5, Scheduled: 9 },
    { name: 'Thu', Completed: 9, Scheduled: 14 },
    { name: 'Fri', Completed: 14, Scheduled: 6 },
    { name: 'Sat', Completed: 6, Scheduled: 3 },
    { name: 'Sun', Completed: 3, Scheduled: 1 },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 flex flex-col h-[400px]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Activity className="text-blue-600" size={18} />
          <h3 className="font-bold text-gray-800 text-sm">
            Maintenance Activity — Last 7 Days
          </h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="text-gray-500">Completed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            <span className="text-gray-500">Scheduled</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full text-xs">
        <ResponsiveContainer width="100%" height="95%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="#94a3b8" />
            <YAxis tickLine={false} axisLine={false} stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 29, 58, 0.95)',
                border: 'none',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '11px',
              }}
            />
            <Line
              type="monotone"
              dataKey="Completed"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ r: 4, strokeWidth: 1 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="Scheduled"
              stroke="#A855F7"
              strokeWidth={3}
              dot={{ r: 4, strokeWidth: 1 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Metrics Row beneath chart */}
      <div className="grid grid-cols-4 border-t border-gray-100 pt-5 mt-3 text-center">
        <div className="space-y-0.5">
          <span className="text-2xl font-extrabold text-blue-600">{completedCount}</span>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Completed</p>
        </div>
        <div className="space-y-0.5">
          <span className="text-2xl font-extrabold text-purple-600">{scheduledCount}</span>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Scheduled</p>
        </div>
        <div className="space-y-0.5">
          <span className="text-2xl font-extrabold text-green-600">93%</span>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">On Time Rate</p>
        </div>
        <div className="space-y-0.5">
          <span className="text-2xl font-extrabold text-amber-500">2.4h</span>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Avg. Duration</p>
        </div>
      </div>
    </div>
  );
};

// 2. Machine Status Doughnut Chart
export const MachineStatusChart = ({ machines = [] }) => {
  // Count states from machines array
  const activeCount = machines.filter((m) => m.status === 'Active').length;
  const maintCount = machines.filter((m) => m.status === 'Under Maintenance').length;
  const inactiveCount = machines.filter((m) => m.status === 'Inactive').length;
  const total = machines.length;

  const data = [
    { name: 'Active', value: activeCount, color: '#3B82F6' },
    { name: 'Under Maintenance', value: maintCount, color: '#F59E0B' },
    { name: 'Inactive', value: inactiveCount, color: '#64748B' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 flex flex-col h-[400px]">
      <div className="flex items-center gap-2 mb-4">
        <Cpu className="text-blue-600" size={18} />
        <h3 className="font-bold text-gray-800 text-sm">Machine Status</h3>
      </div>

      {/* Doughnut Chart Core */}
      <div className="flex-grow flex items-center justify-center relative min-h-[180px]">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={85}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {/* Center Text label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-2">
          <span className="text-3xl font-extrabold text-gray-800 leading-none">{total}</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Total</span>
        </div>
      </div>

      {/* Legend Bars List matching screenshots */}
      <div className="space-y-3.5 mt-2">
        {data.map((item, index) => {
          const percent = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <div key={index} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <div className="text-gray-800">
                  <span className="font-bold">{item.value}</span>
                  <span className="text-gray-400 text-[10px] ml-1.5">{percent}%</span>
                </div>
              </div>
              {/* Custom Mini progress bar */}
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${percent}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
