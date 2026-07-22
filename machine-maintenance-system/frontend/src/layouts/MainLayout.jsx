import React, { useContext } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { ToastContainer } from '../components/Toast';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

export const MainLayout = ({ children }) => {
  const { sidebarCollapsed, setSidebarCollapsed } = useContext(AppContext);

  return (
    <div className="flex min-h-screen bg-bgMain overflow-x-hidden font-sans">
      {/* Sidebar - Desktop Layout and Mobile Drawer overlay */}
      <div 
        className={`fixed md:sticky md:top-0 z-40 transition-transform duration-300 md:translate-x-0 ${
          sidebarCollapsed ? '-translate-x-full md:translate-x-0' : 'translate-x-0'
        }`}
      >
        <Sidebar />
      </div>

      {/* Backdrop for Mobile Sidebar Drawer */}
      {!sidebarCollapsed && (
        <div 
          onClick={() => setSidebarCollapsed(true)} 
          className="fixed inset-0 bg-slate-900/50 z-30 md:hidden backdrop-blur-sm"
        />
      )}

      {/* Main viewport area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen relative">
        <Navbar />
        
        {/* Page Content Panel with framer-motion Page Transitions */}
        <main className="flex-grow p-4 sm:p-6 overflow-y-auto max-w-[1600px] mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating System Alerts Toast Panel */}
      <ToastContainer />
    </div>
  );
};
export default MainLayout;
