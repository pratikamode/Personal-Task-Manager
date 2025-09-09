import { useApp } from '../../context/AppContext';
import { Bell, Search, Plus } from 'lucide-react';

const Header = () => {
  const { currentPage, dispatch } = useApp();

  const getPageTitle = () => {
    const titles = {
      dashboard: 'Dashboard',
      tasks: 'Tasks',
      calendar: 'Calendar',
      reminders: 'Reminders',
      settings: 'Settings'
    };
    return titles[currentPage] || 'Dashboard';
  };

  const handleAddTask = () => {
    // This will be handled by the parent component
    console.log('Add task clicked');
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{getPageTitle()}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {currentPage === 'dashboard' && 'Overview of your tasks and productivity'}
            {currentPage === 'tasks' && 'Manage your tasks and track progress'}
            {currentPage === 'calendar' && 'View tasks in calendar format'}
            {currentPage === 'reminders' && 'Upcoming reminders and notifications'}
            {currentPage === 'settings' && 'Account settings and preferences'}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* Add Task Button */}
          {currentPage === 'tasks' && (
            <button
              onClick={handleAddTask}
              className="btn-primary flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
