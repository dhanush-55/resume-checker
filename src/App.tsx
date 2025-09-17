import React, { useState } from 'react';
import Layout from './components/Layout';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import JobSeekerViews from './components/JobSeekerViews';
import HRViews from './components/HRViews';
import { mockAnalyticsData } from './data/mockData';

function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = (user: any) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('dashboard');
  };

  if (!currentUser) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  const renderView = () => {
    if (currentView === 'dashboard') {
      return <Dashboard currentUser={currentUser} analyticsData={mockAnalyticsData} />;
    }

    if (currentUser.role === 'hr') {
      return <HRViews currentView={currentView} />;
    } else {
      return <JobSeekerViews currentView={currentView} />;
    }
  };

  return (
    <Layout
      currentUser={currentUser}
      currentView={currentView}
      onViewChange={setCurrentView}
      onLogout={handleLogout}
    >
      {renderView()}
    </Layout>
  );
}

export default App;