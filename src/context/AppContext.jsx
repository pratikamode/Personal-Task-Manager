import { createContext, useContext, useReducer, useEffect } from 'react';
import apiService from '../services/api';

const AppContext = createContext();

// Initial state
const initialState = {
  currentPage: 'dashboard',
  tasks: [],
  analytics: {
    dailyCompleted: [
      { date: '2024-01-10', completed: 3 },
      { date: '2024-01-11', completed: 2 },
      { date: '2024-01-12', completed: 4 },
      { date: '2024-01-13', completed: 1 },
      { date: '2024-01-14', completed: 5 },
      { date: '2024-01-15', completed: 2 },
      { date: '2024-01-16', completed: 3 }
    ],
    weeklyCompleted: [
      { week: 'Week 1', completed: 15 },
      { week: 'Week 2', completed: 18 },
      { week: 'Week 3', completed: 12 },
      { week: 'Week 4', completed: 20 }
    ],
    performanceScore: 85
  }
};

// Reducer for state management
const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    
    case 'SET_TASKS':
      return {
        ...state,
        tasks: action.payload
      };
    
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };
    
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        )
      };
    
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };
    
    case 'TOGGLE_TASK_STATUS':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { 
                ...task, 
                status: task.status === 'completed' ? 'pending' : 'completed',
                progressPercentage: task.status === 'completed' ? task.progressPercentage : 100
              }
            : task
        )
      };
    
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load tasks when component mounts
  useEffect(() => {
    const loadTasks = async () => {
      if (apiService.isAuthenticated()) {
        try {
          const tasks = await apiService.getTasks();
          dispatch({ type: 'SET_TASKS', payload: tasks });
        } catch (error) {
          console.error('Failed to load tasks:', error);
        }
      }
    };
    
    loadTasks();
  }, []);

  const value = {
    ...state,
    dispatch
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
