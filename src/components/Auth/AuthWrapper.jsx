import { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import Notification from '../UI/Notification';
import { useAuth } from '../../context/AuthContext';

const AuthWrapper = () => {
  const [authMode, setAuthMode] = useState('login'); // 'login', 'signup'
  const { error, successMessage, clearMessages } = useAuth();

  const handleSwitchToSignup = () => {
    clearMessages();
    setAuthMode('signup');
  };

  const handleSwitchToLogin = () => {
    clearMessages();
    setAuthMode('login');
  };

  const renderAuthComponent = () => {
    switch (authMode) {
      case 'login':
        return (
          <Login
            onSwitchToSignup={handleSwitchToSignup}
          />
        );
      case 'signup':
        return <Signup onSwitchToLogin={handleSwitchToLogin} />;
      default:
        return (
          <Login
            onSwitchToSignup={handleSwitchToSignup}
          />
        );
    }
  };

  return (
    <>
      {renderAuthComponent()}
      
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

export default AuthWrapper;
