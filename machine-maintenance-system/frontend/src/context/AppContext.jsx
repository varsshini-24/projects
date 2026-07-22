import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

// Helper to load state from localStorage or use default
const loadFromStorage = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch (e) {
    console.error("Storage error:", e);
    return defaultValue;
  }
};

export const AppProvider = ({ children }) => {
  // Navigation / View State
  const [currentView, setCurrentView] = useState(() => loadFromStorage('mmms_view', 'dashboard'));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Authentication State
  const [user, setUser] = useState(() => loadFromStorage('mmms_user', null)); // null when logged out

  // Toast Notification State
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // 1. Initial Machines List (42 items total: 31 Active, 7 Under Maintenance, 4 Inactive)
  const initialMachines = [
    { id: 'CBC-12', machineName: 'Cream Blending CBC-12', type: 'Cream Blending', status: 'Active', installationDate: '2022-04-12', serviceInterval: 30, lastServiceDate: '2026-07-01', nextServiceDate: '2026-08-01', criticalityLevel: 'High' },
    { id: 'MX-04', machineName: 'Mixer Unit MX-04', type: 'Mixer', status: 'Under Maintenance', installationDate: '2023-01-15', serviceInterval: 45, lastServiceDate: '2026-06-15', nextServiceDate: '2026-07-30', criticalityLevel: 'High' },
    { id: 'FP-07', machineName: 'Fill & Pack FP-07', type: 'Fill & Pack', status: 'Active', installationDate: '2021-11-20', serviceInterval: 60, lastServiceDate: '2026-05-27', nextServiceDate: '2026-07-27', criticalityLevel: 'Medium' },
    { id: 'BL-02', machineName: 'Boiler Unit BL-02', type: 'Boiler', status: 'Active', installationDate: '2020-08-10', serviceInterval: 90, lastServiceDate: '2026-04-02', nextServiceDate: '2026-07-02', criticalityLevel: 'High' },
    { id: 'LA-09', machineName: 'Label Affixer LA-09', type: 'Labeling', status: 'Inactive', installationDate: '2024-03-22', serviceInterval: 90, lastServiceDate: '2026-03-25', nextServiceDate: '2026-06-25', criticalityLevel: 'Low' },
    { id: 'HS-15', machineName: 'Heat Sealer HS-15', type: 'Sealing', status: 'Active', installationDate: '2026-07-21', serviceInterval: 120, lastServiceDate: '2026-07-21', nextServiceDate: '2026-11-21', criticalityLevel: 'Medium' },
  ];

  // Helper to generate the remaining of the 42 machines programmatically for richness
  const generateDummyMachines = () => {
    const list = [...initialMachines];
    const types = ['Mixer', 'Compressor', 'Conveyor', 'Capping Machine', 'Water Purifier', 'Labeling', 'Packaging'];
    const criticalities = ['High', 'Medium', 'Low'];
    const statuses = ['Active', 'Active', 'Active', 'Active', 'Under Maintenance', 'Inactive']; // Weight active more

    while (list.length < 42) {
      const idNum = list.length + 1;
      const type = types[idNum % types.length];
      const status = statuses[idNum % statuses.length];
      const criticality = criticalities[idNum % criticalities.length];
      const daysAgo = 10 + (idNum * 5) % 150;
      
      const lastDate = new Date();
      lastDate.setDate(lastDate.getDate() - daysAgo);
      const nextDate = new Date(lastDate);
      nextDate.setDate(nextDate.getDate() + 90);

      list.push({
        id: `MCH-${idNum < 10 ? '0' + idNum : idNum}`,
        machineName: `${type} Unit ${idNum}`,
        type: type,
        status: status,
        installationDate: new Date(2022, 1, 1 + idNum).toISOString().split('T')[0],
        serviceInterval: 90,
        lastServiceDate: lastDate.toISOString().split('T')[0],
        nextServiceDate: nextDate.toISOString().split('T')[0],
        criticalityLevel: criticality,
      });
    }

    // Force count match (31 active, 7 under maintenance, 4 inactive)
    let active = 0, underMaint = 0, inactive = 0;
    list.forEach(m => {
      if (m.status === 'Active') active++;
      else if (m.status === 'Under Maintenance') underMaint++;
      else inactive++;
    });

    // Tweak to exact numbers
    list.forEach(m => {
      if (active > 31 && m.status === 'Active') {
        m.status = 'Inactive';
        active--; inactive++;
      }
      if (underMaint < 7 && m.status === 'Inactive' && inactive > 4) {
        m.status = 'Under Maintenance';
        inactive--; underMaint++;
      }
      if (underMaint > 7 && m.status === 'Under Maintenance') {
        m.status = 'Active';
        underMaint--; active++;
      }
      if (inactive < 4 && m.status === 'Active' && active > 31) {
        m.status = 'Inactive';
        active--; inactive++;
      }
      if (inactive > 4 && m.status === 'Inactive') {
        m.status = 'Active';
        inactive--; active++;
      }
    });

    return list;
  };

  const [machines, setMachines] = useState(() => loadFromStorage('mmms_machines', generateDummyMachines()));

  // 2. Initial Maintenance Jobs List
  const initialJobs = [
    { id: 'WO-2845', machineId: 'CBC-12', machineName: 'CBC-12', type: 'Preventive', issueDescription: 'Routine monthly checkup & pump calibration', technicianName: 'R. Kumar', status: 'Completed', date: '28 Jun 2025', priority: 'High', reportedDate: '2025-06-28', repairCost: 150 },
    { id: 'WO-2846', machineId: 'MX-04', machineName: 'MX-04', type: 'Corrective', issueDescription: 'Abnormal motor heating and high noise levels', technicianName: 'P. Sharma', status: 'In Progress', date: '30 Jun 2025', priority: 'High', reportedDate: '2025-06-30', repairCost: 450 },
    { id: 'WO-2847', machineId: 'FP-07', machineName: 'FP-07', type: 'Preventive', issueDescription: 'Roller chain lubrication and belt alignment', technicianName: 'A. James', status: 'Completed', date: '27 Jun 2025', priority: 'Low', reportedDate: '2025-06-27', repairCost: 80 },
    { id: 'WO-2848', machineId: 'BL-02', machineName: 'BL-02', type: 'Inspection', issueDescription: 'Quarterly pressure vessel safety inspection', technicianName: 'M. Vasuki', status: 'Scheduled', date: '02 Jul 2025', priority: 'Medium', reportedDate: '2025-07-01', repairCost: 0 },
    { id: 'WO-2849', machineId: 'LA-09', machineName: 'LA-09', type: 'Corrective', issueDescription: 'Sensor failure leading to label misalignment', technicianName: 'S. Kumar', status: 'Overdue', date: '25 Jun 2025', priority: 'High', reportedDate: '2025-06-24', repairCost: 200 },
  ];

  // Helper to generate additional historical jobs for the chart (Completed / Scheduled)
  const generateDummyJobs = () => {
    const list = [...initialJobs];
    const techs = ['R. Kumar', 'P. Sharma', 'A. James', 'M. Vasuki', 'S. Kumar'];
    const types = ['Preventive', 'Corrective', 'Inspection', 'Lubrication'];
    
    // Add 15 more completed jobs for history
    for (let i = 1; i <= 15; i++) {
      const type = types[i % types.length];
      const tech = techs[i % techs.length];
      const cost = 50 + (i * 35) % 300;
      const daysAgo = 5 + i * 2;
      const jobDate = new Date();
      jobDate.setDate(jobDate.getDate() - daysAgo);

      list.push({
        id: `WO-28${20 - i}`,
        machineId: `MCH-${(i % 30) + 1}`,
        machineName: `MCH-${(i % 30) + 1}`,
        type: type,
        issueDescription: `Completed maintenance sequence #${100 + i}`,
        technicianName: tech,
        status: 'Completed',
        date: jobDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        priority: i % 3 === 0 ? 'High' : (i % 2 === 0 ? 'Medium' : 'Low'),
        reportedDate: jobDate.toISOString().split('T')[0],
        repairCost: cost,
      });
    }

    return list;
  };

  const [maintenanceJobs, setMaintenanceJobs] = useState(() => loadFromStorage('mmms_jobs', generateDummyJobs()));

  // 3. Upcoming Services
  const initialUpcoming = [
    { id: 'UP-01', machineId: 'CBC-12', machineName: 'CBC-12 — Preventive', type: 'Cream Blending', tech: 'Tech: R. Kumar', date: '01 Jul', dateFull: '01 Jul 2025', priority: 'High' },
    { id: 'UP-02', machineId: 'BL-02', machineName: 'BL-02 — Inspection', type: 'Boiler', tech: 'Tech: M. Vasuki', date: '03 Jul', dateFull: '03 Jul 2025', priority: 'Medium' },
    { id: 'UP-03', machineId: 'FP-07', machineName: 'FP-07 — Lubrication', type: 'Fill & Pack', tech: 'Tech: A. James', date: '05 Jul', dateFull: '05 Jul 2025', priority: 'Low' },
  ];
  const [upcomingServices, setUpcomingServices] = useState(() => loadFromStorage('mmms_upcoming', initialUpcoming));

  // 4. Recent Activity Logs
  const initialActivity = [
    { id: 'ACT-1', title: 'FP-07 maintenance completed', desc: 'Technician A. James closed work order #WO-2847', time: '2:30 PM, today', type: 'completed' },
    { id: 'ACT-2', title: 'New machine added — HS-15', desc: 'Heat Sealer added by Admin Manager', time: '11:15 AM, today', type: 'added' },
    { id: 'ACT-3', title: 'MX-04 flagged for corrective maintenance', desc: 'Operator reported abnormal vibration', time: '9:00 AM, today', type: 'flagged' },
    { id: 'ACT-4', title: 'BL-02 Inspection scheduled', desc: 'Scheduled by Maintenance Manager', time: '1 day ago', type: 'scheduled' },
  ];
  const [activityTimeline, setActivityTimeline] = useState(() => loadFromStorage('mmms_activity', initialActivity));

  // 5. System Notifications
  const initialNotifications = [
    { id: 1, title: 'Machine Overdue', desc: 'LA-09 has been overdue for service since Jun 25.', read: false, time: '2 hours ago' },
    { id: 2, title: 'Work Order Updated', desc: 'MX-04 is set to In Progress by P. Sharma.', read: false, time: '3 hours ago' },
    { id: 3, title: 'New Machine Active', desc: 'HS-15 is now actively reporting status.', read: true, time: '1 day ago' },
  ];
  const [notifications, setNotifications] = useState(() => loadFromStorage('mmms_notifications', initialNotifications));

  // Global search query
  const [searchQuery, setSearchQuery] = useState('');

  // Persist items
  useEffect(() => {
    localStorage.setItem('mmms_view', JSON.stringify(currentView));
  }, [currentView]);

  useEffect(() => {
    localStorage.setItem('mmms_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('mmms_machines', JSON.stringify(machines));
  }, [machines]);

  useEffect(() => {
    localStorage.setItem('mmms_jobs', JSON.stringify(maintenanceJobs));
  }, [maintenanceJobs]);

  useEffect(() => {
    localStorage.setItem('mmms_upcoming', JSON.stringify(upcomingServices));
  }, [upcomingServices]);

  useEffect(() => {
    localStorage.setItem('mmms_activity', JSON.stringify(activityTimeline));
  }, [activityTimeline]);

  useEffect(() => {
    localStorage.setItem('mmms_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // --- ACTIONS ---

  // Login
  const loginUser = (username, role) => {
    const newUser = { username, role, avatar: username.substring(0, 2).toUpperCase() };
    setUser(newUser);
    addToast(`Welcome back, ${username}! Logged in as ${role}.`, 'success');
    setCurrentView('dashboard');
  };

  // Logout
  const logoutUser = () => {
    setUser(null);
    addToast('Successfully signed out.', 'info');
  };

  // Register a new machine
  const addMachine = (machineData) => {
    const newMachine = {
      id: machineData.id || `CBC-${Math.floor(Math.random() * 90) + 10}`,
      machineName: machineData.name,
      type: machineData.type,
      status: 'Active', // Default status
      installationDate: machineData.installationDate,
      serviceInterval: parseInt(machineData.serviceInterval, 10),
      lastServiceDate: machineData.lastServiceDate || machineData.installationDate,
      nextServiceDate: machineData.nextServiceDate,
      criticalityLevel: machineData.criticality,
    };

    setMachines((prev) => [newMachine, ...prev]);

    // Log Activity
    const newLog = {
      id: `ACT-${Date.now()}`,
      title: `New machine added — ${newMachine.id}`,
      desc: `${newMachine.machineName} added by ${user?.username || 'System'}`,
      time: 'Just now',
      type: 'added'
    };
    setActivityTimeline((prev) => [newLog, ...prev]);
    addToast(`Machine ${newMachine.machineName} registered successfully!`, 'success');
  };

  // Create a Maintenance ticket
  const addMaintenanceJob = (jobData) => {
    const newJob = {
      id: `WO-${Math.floor(Math.random() * 900) + 2800}`,
      machineId: jobData.machineId,
      machineName: jobData.machineId, // simplified binding
      type: jobData.type,
      issueDescription: jobData.issueDescription,
      technicianName: jobData.technicianName || 'Unassigned',
      status: jobData.technicianName ? 'In Progress' : 'Scheduled',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      priority: jobData.priority,
      reportedDate: new Date().toISOString().split('T')[0],
      repairCost: 0,
    };

    setMaintenanceJobs((prev) => [newJob, ...prev]);

    // Update machine status to Under Maintenance if corrective
    if (jobData.type === 'Corrective') {
      updateMachineStatus(jobData.machineId, 'Under Maintenance');
    }

    // Log activity
    const newLog = {
      id: `ACT-${Date.now()}`,
      title: `${jobData.type} Maintenance Scheduled`,
      desc: `Ticket created for machine ${jobData.machineId}`,
      time: 'Just now',
      type: 'scheduled'
    };
    setActivityTimeline((prev) => [newLog, ...prev]);
    addToast(`Maintenance ticket ${newJob.id} raised successfully.`, 'success');
  };

  // Complete maintenance job
  const completeJob = (jobId, cost = 120) => {
    setMaintenanceJobs((prev) =>
      prev.map((job) => {
        if (job.id === jobId) {
          // Update machine status back to active
          updateMachineStatus(job.machineId, 'Active');
          
          // Log Activity
          const newLog = {
            id: `ACT-${Date.now()}`,
            title: `${job.machineId} maintenance completed`,
            desc: `Technician ${job.technicianName} closed work order #${job.id}`,
            time: 'Just now',
            type: 'completed'
          };
          setActivityTimeline((prevLogs) => [newLog, ...prevLogs]);

          return {
            ...job,
            status: 'Completed',
            repairCost: cost,
            repairDate: new Date().toISOString().split('T')[0],
          };
        }
        return job;
      })
    );
    addToast(`Work Order ${jobId} marked as completed!`, 'success');
  };

  // Update Machine Status
  const updateMachineStatus = (machineId, newStatus) => {
    setMachines((prev) =>
      prev.map((m) => (m.id === machineId || m.machineName.includes(machineId) ? { ...m, status: newStatus } : m))
    );
  };

  // Update Technician Assignment
  const assignTechnician = (jobId, techName) => {
    setMaintenanceJobs((prev) =>
      prev.map((job) =>
        job.id === jobId
          ? {
              ...job,
              technicianName: techName,
              status: job.status === 'Scheduled' ? 'In Progress' : job.status,
            }
          : job
      )
    );
    addToast(`Assigned ${techName} to Work Order ${jobId}`, 'info');
  };

  // Delete/Archive Machine
  const deleteMachine = (machineId) => {
    const machine = machines.find(m => m.id === machineId);
    setMachines((prev) => prev.filter((m) => m.id !== machineId));
    addToast(`Machine ${machine?.machineName || machineId} deleted.`, 'warning');
  };

  // Mark all notifications as read
  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Toggle notification read status
  const toggleNotification = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        sidebarCollapsed,
        setSidebarCollapsed,
        user,
        loginUser,
        logoutUser,
        machines,
        setMachines,
        maintenanceJobs,
        setMaintenanceJobs,
        upcomingServices,
        setUpcomingServices,
        activityTimeline,
        notifications,
        searchQuery,
        setSearchQuery,
        addMachine,
        addMaintenanceJob,
        completeJob,
        updateMachineStatus,
        assignTechnician,
        deleteMachine,
        markAllNotificationsRead,
        toggleNotification,
        toasts,
        addToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
