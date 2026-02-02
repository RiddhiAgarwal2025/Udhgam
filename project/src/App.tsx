import { AppProvider, useApp } from './contexts/AppContext';
import Sidebar from './components/Sidebar';
import HomePage from './components/HomePage';
import SkillFlowPage from './components/SkillFlowPage';
import SkillStatsPage from './components/SkillStatsPage';
import WorkPage from './components/WorkPage';
import ProjectsPage from './components/ProjectsPage';
import ProfilePage from './components/ProfilePage';
import AuthPage from './components/AuthPage';
import { useState } from 'react';

function AppContent() {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'skill-flow':
        return <SkillFlowPage />;
      case 'skill-stats':
        return <SkillStatsPage />;
      case 'work':
        return <WorkPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0f0f0f]">
      <Sidebar />
      <main className="ml-64 flex-1">
        {renderPage()}
      </main>
    </div>
  );
}


function App() {
  const [authenticated, setAuthenticated] = useState(false);

  return (
    <AppProvider>
      {authenticated ? (
        <AppContent />
      ) : (
        <AuthPage onAuth={() => setAuthenticated(true)} />
      )}
    </AppProvider>
  );
}

export default App;
