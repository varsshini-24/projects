import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import { LoginForm } from './components/LoginForm';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { MachineManagement } from './pages/MachineManagement';
import { AddMachine } from './pages/AddMachine';
import { MaintenanceList } from './pages/MaintenanceList';
import { MaintenanceHistory } from './pages/History';
import { UserProfile } from './pages/UserProfile';

const AppContent = () => {
  const { user, currentView } = useContext(AppContext);

  // If no user is logged in, show the Centered LoginForm Card
  if (!user) {
    return <LoginForm />;
  }

  // Switch pages based on active navigation view state
  const renderActiveView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'machines':
        return <MachineManagement />;
      case 'add-machine':
        return <AddMachine />;
      case 'maintenance':
        return <MaintenanceList />;
      case 'history':
        return <MaintenanceHistory />;
      case 'profile':
        return <UserProfile />;
      default:
        return <Dashboard />;
    }
  };

  return <MainLayout>{renderActiveView()}</MainLayout>;
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
