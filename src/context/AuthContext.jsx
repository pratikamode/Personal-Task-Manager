import { createContext, useContext, useReducer, useEffect } from 'react';
import apiService from '../services/api';

const AuthContext = createContext();

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  successMessage: null
};

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isLoading: true,
        error: null,
        successMessage: null
      };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
        successMessage: 'Login successful! Welcome back!'
      };
    
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
        successMessage: null
      };
    
    case 'SIGNUP_START':
      return {
        ...state,
        isLoading: true,
        error: null,
        successMessage: null
      };
    
    case 'SIGNUP_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
        successMessage: 'Account created successfully! Welcome!'
      };
    
    case 'SIGNUP_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
        successMessage: null
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        successMessage: 'Logged out successfully!'
      };
    
    case 'RESET_PASSWORD_SUCCESS':
      return {
        ...state,
        isLoading: false,
        error: null,
        successMessage: 'Password reset email sent! Check your inbox.'
      };
    
    case 'RESET_PASSWORD_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
        successMessage: null
      };
    
    case 'CLEAR_MESSAGES':
      return {
        ...state,
        error: null,
        successMessage: null
      };
    
    case 'INIT_AUTH':
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: action.payload.isAuthenticated
      };
    
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize authentication state on app load
  useEffect(() => {
    const initAuth = () => {
      if (apiService.isAuthenticated()) {
        const user = apiService.getCurrentUser();
        dispatch({ type: 'INIT_AUTH', payload: { user, isAuthenticated: true } });
      }
    };
    
    initAuth();
  }, []);

  // Authentication functions using API service
  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      const response = await apiService.login(email, password);
      dispatch({ type: 'LOGIN_SUCCESS', payload: response.user });
      return { success: true };
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const signup = async (name, email, password) => {
    dispatch({ type: 'SIGNUP_START' });
    
    try {
      const response = await apiService.register(name, email, password);
      dispatch({ type: 'SIGNUP_SUCCESS', payload: response.user });
      return { success: true };
    } catch (error) {
      dispatch({ type: 'SIGNUP_FAILURE', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const resetPassword = async (email) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email) {
        dispatch({ type: 'RESET_PASSWORD_SUCCESS' });
        return { success: true };
      } else {
        dispatch({ type: 'RESET_PASSWORD_FAILURE', payload: 'Please enter your email address' });
        return { success: false, error: 'Please enter your email address' };
      }
    } catch (error) {
      dispatch({ type: 'RESET_PASSWORD_FAILURE', payload: 'Password reset failed. Please try again.' });
      return { success: false, error: 'Password reset failed. Please try again.' };
    }
  };

  const logout = () => {
    apiService.logout();
    dispatch({ type: 'LOGOUT' });
  };

  const clearMessages = () => {
    dispatch({ type: 'CLEAR_MESSAGES' });
  };

  const value = {
    ...state,
    login,
    signup,
    resetPassword,
    logout,
    clearMessages
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
