import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Eye, EyeOff, Settings, AlertTriangle } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const LoginForm = () => {
  const { loginUser, addToast } = useContext(AppContext);
  const [username, setUsername] = useState('shanmugam');
  const [password, setPassword] = useState('password');
  const [role, setRole] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    if (!username.trim()) {
      tempErrors.username = 'Username is required';
    }
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 4) {
      tempErrors.password = 'Password must be at least 4 characters';
    }
    if (!role) {
      tempErrors.role = 'Please select your role';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      addToast('Please fix the errors in the form', 'warning');
      return;
    }

    setIsLoading(true);
    // Simulate loading for realistic UX
    setTimeout(() => {
      setIsLoading(false);
      loginUser(username, role);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-[#0f1d3a] via-[#1E3A6E] to-[#3B82F6] overflow-hidden px-4">
      {/* Background Abstract Floating Circles */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-blue-600/20 to-indigo-800/10 blur-3xl animate-float-slow" />
      <div className="absolute bottom-[-15%] right-[-5%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-cyan-600/10 to-blue-900/30 blur-3xl animate-float-slower" />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md bg-white rounded-2xl shadow-premium overflow-hidden border border-white/20 z-10"
      >
        {/* Header Section */}
        <div className="bg-[#1E3A6E] p-8 text-center text-white relative">
          <div className="mx-auto w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-4 border border-white/20">
            <Settings className="text-white animate-spin-gear" size={32} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight mb-1 text-white">
            Machine Maintenance System
          </h2>
          <p className="text-[11px] font-semibold text-blue-300 uppercase tracking-widest leading-relaxed">
            CHERAN BEAUTY CARE PRODUCT MANUFACTURING
          </p>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <p className="text-center text-sm text-gray-500 font-medium">
            Sign in to access the maintenance portal
          </p>

          {/* Username Input */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1">
              <User size={13} className="text-gray-400" /> Username
            </label>
            <div className={`flex items-center border rounded-xl overflow-hidden bg-slate-50 transition-all ${errors.username ? 'border-red-500 ring-2 ring-red-500/25' : 'border-gray-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20'}`}>
              <div className="p-3 bg-gray-100/50 border-r border-gray-200 text-gray-400">
                <User size={18} />
              </div>
              <input
                type="text"
                placeholder="e.g. shanmugam"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none text-sm font-medium"
              />
            </div>
            {errors.username && (
              <span className="text-xs text-red-500 font-semibold flex items-center gap-1">
                <AlertTriangle size={12} /> {errors.username}
              </span>
            )}
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1">
              <Lock size={13} className="text-gray-400" /> Password
            </label>
            <div className={`flex items-center border rounded-xl overflow-hidden bg-slate-50 transition-all ${errors.password ? 'border-red-500 ring-2 ring-red-500/25' : 'border-gray-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20'}`}>
              <div className="p-3 bg-gray-100/50 border-r border-gray-200 text-gray-400">
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none text-sm font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-3 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <span className="text-xs text-red-500 font-semibold flex items-center gap-1">
                <AlertTriangle size={12} /> {errors.password}
              </span>
            )}
          </div>

          {/* Role Dropdown */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1">
              <Settings size={13} className="text-gray-400" /> Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={`w-full p-3 border rounded-xl bg-slate-50 text-gray-800 placeholder-gray-400 text-sm font-medium transition-all focus:outline-none ${errors.role ? 'border-red-500 ring-2 ring-red-500/25' : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'}`}
            >
              <option value="">Select your role</option>
              <option value="Administrator">Administrator</option>
              <option value="Maintenance Manager">Maintenance Manager</option>
              <option value="Technician">Technician</option>
              <option value="Machine Operator">Machine Operator</option>
            </select>
            {errors.role && (
              <span className="text-xs text-red-500 font-semibold flex items-center gap-1">
                <AlertTriangle size={12} /> {errors.role}
              </span>
            )}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                defaultChecked
              />
              <span className="font-medium text-gray-500">Remember Me</span>
            </label>
            <a href="#" className="font-semibold text-blue-600 hover:text-blue-500 hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Sign In Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-soft transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:bg-blue-400"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Signing in...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </motion.button>
        </form>

        {/* Footer Section */}
        <div className="bg-slate-50 border-t border-gray-100 p-6 text-center text-xs space-y-1">
          <div className="flex items-center justify-center gap-1.5 font-bold text-gray-500">
            <Lock size={12} className="text-gray-400" />
            <span>Secure portal — Authorized personnel only</span>
          </div>
          <p className="text-gray-400 font-medium">
            © 2025 Cheran Beauty Care Product Manufacturing Co.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
