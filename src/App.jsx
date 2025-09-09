import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Dashboard/Dashboard';
import Tasks from './components/Tasks/Tasks';
import Calendar from './components/Calendar/Calendar';
import Reminders from './components/Reminders/Reminders';
import Settings from './components/Settings/Settings';
import AuthWrapper from './components/Auth/AuthWrapper';
import Notification from './components/UI/Notification';

const AppContent = () => {
  const { currentPage } = useApp();
  const { isAuthenticated, successMessage, error, clearMessages } = useAuth();

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'tasks':
        return <Tasks />;
      case 'calendar':
        return <Calendar />;
      case 'reminders':
        return <Reminders />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  // Show authentication pages if not logged in
  // if (!isAuthenticated) {
  //   return <AuthWrapper />;
  // }

  // Show main application if logged in
  return (
    <>
      <div className="h-screen flex bg-gray-50">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header />
          
          {/* Page Content */}
          <main className="flex-1 overflow-y-auto">
            {renderPage()}
          </main>
        </div>
      </div>
      
      {/* Success Notification */}
      {successMessage && (
        <Notification
          message={successMessage}
          type="success"
          onClose={clearMessages}
        />
      )}
      
      {/* Error Notification */}
      {error && (
        <Notification
          message={error}
          type="error"
          onClose={clearMessages}
        />
      )}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
