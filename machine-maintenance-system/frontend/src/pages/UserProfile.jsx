import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { User, Shield, Key, Eye, EyeOff, Check, Edit2, AlertCircle } from 'lucide-react';

export const UserProfile = () => {
  const { user, loginUser, addToast } = useContext(AppContext);

  // Switch role state
  const [selectedRole, setSelectedRole] = useState(user?.role || 'Administrator');

  // Change password states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [passErrors, setPassErrors] = useState({});

  // Role permissions lookup
  const rolePermissions = {
    Administrator: [
      'Full Administrative Access',
      'Register New Fleet Machines',
      'Raise Preventive / Corrective Tickets',
      'Delete or Edit Machinery Specs',
      'Assign Technicians to Work Orders',
      'Resolve Tickets and Edit Invoices',
      'Export Complete Database as CSV',
    ],
    'Maintenance Manager': [
      'Manage Machinery Fleet Inventory',
      'Schedule Routine Inspections',
      'Raise Corrective Work Orders',
      'Assign Technicians to Work Orders',
      'Close Tickets and Log Repair Invoices',
      'Export Fleet Data Sheet',
    ],
    Technician: [
      'View Active Diagnostics Orders',
      'Update Maintenance Status (e.g. In Progress)',
      'Resolve Tickets and Log Spare Parts Cost',
      'Inspect Machinery Specifications',
    ],
    'Machine Operator': [
      'Flag Faulty/Malfunctioning Machinery',
      'Raise Corrective Maintenance Requests',
      'Inspect Active Machine Inventory',
    ],
  };

  const handleSwitchRole = (e) => {
    const role = e.target.value;
    setSelectedRole(role);
    // Simulates logging in as same username but new role
    loginUser(user?.username || 'user', role);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    const errors = {};
    if (!oldPassword) errors.oldPassword = 'Old password is required';
    if (!newPassword) {
      errors.newPassword = 'New password is required';
    } else if (newPassword.length < 6) {
      errors.newPassword = 'Password must be at least 6 characters';
    }
    if (newPassword !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setPassErrors(errors);

    if (Object.keys(errors).length === 0) {
      addToast('Password successfully updated!', 'success');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      addToast('Please correct the validation issues.', 'warning');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft">
        <h2 className="text-xl font-bold text-gray-800 tracking-tight">User Account Profile</h2>
        <p className="text-xs text-gray-400 font-bold mt-1">Configure profile details, change security passwords, or view access credentials.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Avatar & Profile card */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 flex flex-col items-center text-center">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-blue-100 text-[#1E3A6E] font-extrabold flex items-center justify-center text-3xl border-4 border-blue-50 relative select-none">
              {user?.avatar || 'AM'}
              <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full" />
            </div>

            <div className="mt-4 space-y-1">
              <h3 className="text-lg font-bold text-gray-800">{user?.username}</h3>
              <p className="text-xs font-semibold text-blue-600 bg-blue-50/50 px-3 py-1 rounded-full border border-blue-100 inline-block uppercase tracking-wider">
                {user?.role}
              </p>
            </div>

            {/* Switch Role Simulator Dropdown */}
            <div className="w-full border-t border-gray-100 mt-6 pt-5 space-y-3">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block text-left">
                Role Selector (Simulator)
              </label>
              <select
                value={user?.role}
                onChange={handleSwitchRole}
                className="w-full p-3 border border-gray-200 rounded-xl bg-slate-50 text-sm font-semibold focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="Administrator">Administrator</option>
                <option value="Maintenance Manager">Maintenance Manager</option>
                <option value="Technician">Technician</option>
                <option value="Machine Operator">Machine Operator</option>
              </select>
              <p className="text-[10px] text-gray-400 font-semibold text-left leading-relaxed">
                <AlertCircle size={10} className="inline mr-1" />
                Change roles here to quickly test how the interface limits permissions, actions, and menus dynamically.
              </p>
            </div>
          </div>

          {/* Security Credentials */}
          <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 space-y-4">
            <h4 className="font-bold text-gray-800 text-sm flex items-center gap-2">
              <Key size={16} className="text-blue-600" />
              <span>Change Security Password</span>
            </h4>
            <form onSubmit={handlePasswordChange} className="space-y-4 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-gray-500">Old Password</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className={`w-full p-3 border rounded-xl bg-slate-50 focus:bg-white text-sm focus:outline-none transition-all ${
                    passErrors.oldPassword ? 'border-red-500' : 'border-gray-200 focus:border-blue-500'
                  }`}
                  placeholder="••••••••"
                />
                {passErrors.oldPassword && (
                  <span className="text-[10px] text-red-500 font-bold block mt-1">{passErrors.oldPassword}</span>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">New Password</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={`w-full p-3 border rounded-xl bg-slate-50 focus:bg-white text-sm focus:outline-none transition-all ${
                    passErrors.newPassword ? 'border-red-500' : 'border-gray-200 focus:border-blue-500'
                  }`}
                  placeholder="••••••••"
                />
                {passErrors.newPassword && (
                  <span className="text-[10px] text-red-500 font-bold block mt-1">{passErrors.newPassword}</span>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Confirm New Password</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full p-3 border rounded-xl bg-slate-50 focus:bg-white text-sm focus:outline-none transition-all ${
                    passErrors.confirmPassword ? 'border-red-500' : 'border-gray-200 focus:border-blue-500'
                  }`}
                  placeholder="••••••••"
                />
                {passErrors.confirmPassword && (
                  <span className="text-[10px] text-red-500 font-bold block mt-1">{passErrors.confirmPassword}</span>
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-gray-500 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showPass}
                    onChange={() => setShowPass(!showPass)}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Show Passwords</span>
                </label>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#1E3A6E] hover:bg-blue-900 text-white rounded-xl font-bold cursor-pointer transition-all shadow-soft"
                >
                  Save Password
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Permissions Matrix */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 space-y-4">
            <h4 className="font-bold text-gray-800 text-sm flex items-center gap-2 border-b border-gray-50 pb-4">
              <Shield size={18} className="text-blue-600" />
              <span>Assigned Security Credentials & Permissions</span>
            </h4>

            <div className="space-y-5">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                  Active Access Scope
                </span>
                <p className="text-xs font-semibold text-gray-600 leading-relaxed">
                  As a registered <span className="font-extrabold text-blue-600">{user?.role}</span>, your access to MMMS machinery settings is restricted by the policies of <span className="font-bold text-gray-700">Cheran Beauty Care Product Manufacturing</span>. Below are your active permissions scopes:
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {(rolePermissions[user?.role] || []).map((perm, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs font-semibold text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-green-50 border border-green-200 text-green-600 flex items-center justify-center mt-0.5 shrink-0">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span className="leading-normal">{perm}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default UserProfile;
