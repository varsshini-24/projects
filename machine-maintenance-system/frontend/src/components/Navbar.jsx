import React, { useContext, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Search, Bell, Settings, User, ChevronDown, Check, Trash } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const Navbar = () => {
  const {
    currentView,
    sidebarCollapsed,
    setSidebarCollapsed,
    user,
    notifications,
    toggleNotification,
    markAllNotificationsRead,
    searchQuery,
    setSearchQuery
  } = useContext(AppContext);

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const viewTitles = {
    dashboard: 'Dashboard',
    machines: 'Machine Management',
    'add-machine': 'Add New Machine',
    maintenance: 'Maintenance Orders',
    history: 'Maintenance History',
    profile: 'User Profile Settings',
  };

  return (
    <nav className="bg-white border-b border-gray-200/80 px-6 py-4 flex items-center justify-between h-[73px] sticky top-0 z-30 select-none">
      {/* Left side: Hamburger and View Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-1.5 rounded-xl hover:bg-slate-100 text-[#1E3A6E] transition-colors cursor-pointer"
        >
          <Menu size={22} />
        </button>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight capitalize hidden sm:block">
          {viewTitles[currentView] || 'Overview'}
        </h1>
      </div>

      {/* Right side: Search, Notifications, Settings, Profile */}
      <div className="flex items-center gap-4">
        {/* Search Box */}
        <div className="relative max-w-xs hidden md:block">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search machines or jobs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-60 pl-10 pr-4 py-2 border border-gray-200/80 bg-slate-50/50 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all font-medium text-gray-700"
          />
        </div>

        {/* Notifications Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 rounded-xl text-gray-500 hover:bg-slate-100 hover:text-[#1E3A6E] relative transition-colors cursor-pointer"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[8px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 rounded-2xl shadow-premium z-[999] overflow-hidden"
              >
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <span className="font-bold text-gray-800 text-sm">System Notifications</span>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto divide-y divide-gray-50">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-gray-400 font-medium">
                      No notifications
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => toggleNotification(notif.id)}
                        className={`p-4 flex gap-3 cursor-pointer transition-colors ${
                          notif.read ? 'bg-white opacity-60' : 'bg-blue-50/20 hover:bg-blue-50/40'
                        }`}
                      >
                        <div className="flex-1 space-y-1">
                          <p className="text-xs font-bold text-gray-800 flex items-center justify-between">
                            <span>{notif.title}</span>
                            {!notif.read && (
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                            )}
                          </p>
                          <p className="text-xs text-gray-500 font-medium leading-relaxed">
                            {notif.desc}
                          </p>
                          <span className="text-[10px] text-gray-400 block font-medium">
                            {notif.time}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Settings Button */}
        <button className="p-2 rounded-xl text-gray-500 hover:bg-slate-100 hover:text-[#1E3A6E] transition-colors cursor-pointer hidden sm:block">
          <Settings size={20} />
        </button>

        {/* User Pill / Avatar dropdown */}
        {user && (
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-1.5 border border-gray-200/80 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer select-none"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-xs border border-blue-200">
                {user.avatar}
              </div>
              <div className="flex-col text-left hidden sm:flex">
                <span className="text-xs font-bold text-gray-800 leading-none">{user.username}</span>
                <span className="text-[9px] text-gray-400 font-semibold mt-0.5">{user.role}</span>
              </div>
              <ChevronDown size={14} className="text-gray-400" />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-3 w-48 bg-white border border-gray-100 rounded-2xl shadow-premium z-[999] p-2"
                >
                  <div className="px-3 py-2 border-b border-gray-100">
                    <p className="text-xs text-gray-400 font-semibold">Signed in as</p>
                    <p className="text-sm font-bold text-gray-800 truncate">{user.username}</p>
                  </div>
                  <div className="py-1">
                    <div className="px-3 py-1.5 text-xs text-gray-500 font-medium">
                      Role: <span className="font-bold text-blue-600">{user.role}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </nav>
  );
};
