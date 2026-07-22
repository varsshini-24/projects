import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import { Cpu, Calendar, PlusCircle, ArrowLeft, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AddMachine = () => {
  const { addMachine, setCurrentView } = useContext(AppContext);

  // Form Fields
  const [assetId, setAssetId] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [installationDate, setInstallationDate] = useState(new Date().toISOString().split('T')[0]);
  const [serviceInterval, setServiceInterval] = useState('90');
  const [lastServiceDate, setLastServiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [criticality, setCriticality] = useState('Medium');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const tempErrors = {};
    if (!assetId.trim()) {
      tempErrors.assetId = 'Asset ID is required (e.g. CBC-15)';
    } else if (!/^CBC-\d{2}$|^MCH-\d{2}$/.test(assetId.trim().toUpperCase())) {
      tempErrors.assetId = 'Format must be like CBC-XX or MCH-XX (e.g. CBC-15)';
    }

    if (!name.trim()) {
      tempErrors.name = 'Machine Name is required';
    } else if (name.length < 3) {
      tempErrors.name = 'Machine Name must be at least 3 characters';
    }

    if (!type) {
      tempErrors.type = 'Classification is required';
    }

    if (!installationDate) {
      tempErrors.installationDate = 'Installation Date is required';
    } else {
      const today = new Date();
      const install = new Date(installationDate);
      if (install > today) {
        tempErrors.installationDate = 'Installation date cannot be in the future';
      }
    }

    if (!serviceInterval) {
      tempErrors.serviceInterval = 'Service Interval is required';
    } else {
      const val = parseInt(serviceInterval, 10);
      if (isNaN(val) || val <= 0) {
        tempErrors.serviceInterval = 'Interval must be a positive number of days';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Calculate Next Service Date based on Last Service Date + Interval days
    const lastDateObj = new Date(lastServiceDate || installationDate);
    const intervalDays = parseInt(serviceInterval, 10);
    const nextDateObj = new Date(lastDateObj);
    nextDateObj.setDate(nextDateObj.getDate() + intervalDays);
    const nextServiceDate = nextDateObj.toISOString().split('T')[0];

    setTimeout(() => {
      // Save machine
      addMachine({
        id: assetId.toUpperCase(),
        name,
        type,
        installationDate,
        serviceInterval,
        lastServiceDate,
        nextServiceDate,
        criticality,
      });

      // Confetti splash for wow factor
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setIsSubmitting(false);
      setCurrentView('machines'); // Redirect back to list
    }, 1000);
  };

  const handleBack = () => {
    setCurrentView('machines');
  };

  return (
    <div className="space-y-6">
      {/* Header and Back Button */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-soft flex items-center gap-4">
        <button
          onClick={handleBack}
          className="p-2 border border-gray-250 hover:bg-slate-50 text-gray-500 rounded-xl cursor-pointer transition-colors"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">Register New Asset</h2>
          <p className="text-xs text-gray-400 font-bold mt-1">Register a new machine inside the maintenance inventory catalog.</p>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-premium border border-gray-100 overflow-hidden">
        <div className="bg-[#1E3A6E] p-6 text-white flex items-center gap-3">
          <div className="p-2.5 bg-white/10 rounded-xl border border-white/20">
            <Cpu className="text-white" size={20} />
          </div>
          <div>
            <h3 className="font-bold text-base">Asset Specifications Form</h3>
            <p className="text-xs text-blue-200 font-medium">Please enter exact factory serial specifications.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 select-none">
          {/* Row 1: Asset ID & Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1">
                Asset Serial ID
              </label>
              <input
                type="text"
                placeholder="e.g. CBC-15 or MCH-43"
                value={assetId}
                onChange={(e) => setAssetId(e.target.value)}
                className={`w-full p-3 border rounded-xl bg-slate-50/50 focus:bg-white text-sm font-medium focus:outline-none transition-all ${
                  errors.assetId
                    ? 'border-red-500 ring-2 ring-red-500/25'
                    : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'
                }`}
              />
              {errors.assetId ? (
                <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertTriangle size={12} /> {errors.assetId}
                </span>
              ) : (
                <span className="text-[10px] text-gray-400 font-bold block mt-1">Acceptable prefix formats: CBC-XX or MCH-XX</span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Machine Name
              </label>
              <input
                type="text"
                placeholder="e.g. Filling Nozzle System"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full p-3 border rounded-xl bg-slate-50/50 focus:bg-white text-sm font-medium focus:outline-none transition-all ${
                  errors.name
                    ? 'border-red-500 ring-2 ring-red-500/25'
                    : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'
                }`}
              />
              {errors.name && (
                <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertTriangle size={12} /> {errors.name}
                </span>
              )}
            </div>
          </div>

          {/* Row 2: Type & Criticality */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Machine Classification
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={`w-full p-3 border rounded-xl bg-slate-50/50 focus:bg-white text-sm font-medium focus:outline-none transition-all ${
                  errors.type
                    ? 'border-red-500 ring-2 ring-red-500/25'
                    : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'
                }`}
              >
                <option value="">Select Category</option>
                <option value="Cream Blending">Cream Blending</option>
                <option value="Mixer">Mixer</option>
                <option value="Boiler">Boiler</option>
                <option value="Fill & Pack">Fill & Pack</option>
                <option value="Labeling">Labeling</option>
                <option value="Packaging">Packaging</option>
                <option value="Sealing">Sealing</option>
              </select>
              {errors.type && (
                <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertTriangle size={12} /> {errors.type}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Criticality Level
              </label>
              <select
                value={criticality}
                onChange={(e) => setCriticality(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl bg-slate-50/50 focus:bg-white text-sm font-medium focus:outline-none focus:border-blue-500 transition-all"
              >
                <option value="High">High (Immediate service attention)</option>
                <option value="Medium">Medium (Scheduled priority)</option>
                <option value="Low">Low (Routine periodic audits)</option>
              </select>
            </div>
          </div>

          {/* Row 3: Dates and Intervals */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1">
                <Calendar size={13} /> Installation Date
              </label>
              <input
                type="date"
                value={installationDate}
                onChange={(e) => setInstallationDate(e.target.value)}
                className={`w-full p-3 border rounded-xl bg-slate-50/50 focus:bg-white text-sm font-medium focus:outline-none transition-all ${
                  errors.installationDate
                    ? 'border-red-500 ring-2 ring-red-500/25'
                    : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'
                }`}
              />
              {errors.installationDate && (
                <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertTriangle size={12} /> {errors.installationDate}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Service Interval (days)
              </label>
              <input
                type="number"
                min="1"
                placeholder="e.g. 90"
                value={serviceInterval}
                onChange={(e) => setServiceInterval(e.target.value)}
                className={`w-full p-3 border rounded-xl bg-slate-50/50 focus:bg-white text-sm font-medium focus:outline-none transition-all ${
                  errors.serviceInterval
                    ? 'border-red-500 ring-2 ring-red-500/25'
                    : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10'
                }`}
              />
              {errors.serviceInterval && (
                <span className="text-xs text-red-500 font-semibold flex items-center gap-1 mt-1">
                  <AlertTriangle size={12} /> {errors.serviceInterval}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1">
                <Calendar size={13} /> Last Service Date
              </label>
              <input
                type="date"
                value={lastServiceDate}
                onChange={(e) => setLastServiceDate(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl bg-slate-50/50 focus:bg-white text-sm font-medium focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-150">
            <button
              type="button"
              onClick={handleBack}
              className="px-5 py-2.5 border border-gray-250 text-gray-500 font-bold rounded-xl text-sm hover:bg-slate-50 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-soft hover:shadow-premium transition-all cursor-pointer flex items-center gap-2 disabled:bg-blue-400"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Registering...</span>
                </>
              ) : (
                <>
                  <PlusCircle size={16} />
                  <span>Register Asset</span>
                </>
              )}
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default AddMachine;
