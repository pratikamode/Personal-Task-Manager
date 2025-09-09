import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Bell, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const Reminders = () => {
  const { tasks } = useApp();

  // Get tasks with reminders
  const tasksWithReminders = tasks.filter(task => task.reminder);
  
  // Sort reminders by date
  const sortedReminders = tasksWithReminders.sort((a, b) => 
    new Date(a.reminder) - new Date(b.reminder)
  );

  // Get upcoming reminders (next 7 days)
  const now = new Date();
  const nextWeek = new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000));
  
  const upcomingReminders = sortedReminders.filter(task => {
    const reminderDate = new Date(task.reminder);
    return reminderDate >= now && reminderDate <= nextWeek;
  });

  // Get overdue reminders
  const overdueReminders = sortedReminders.filter(task => {
    const reminderDate = new Date(task.reminder);
    return reminderDate < now && task.status !== 'completed';
  });

  // Get past reminders (completed tasks)
  const pastReminders = sortedReminders.filter(task => {
    const reminderDate = new Date(task.reminder);
    return reminderDate < now && task.status === 'completed';
  });

  const formatReminderTime = (reminderDate) => {
    const date = new Date(reminderDate);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return `${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''} ago`;
    } else if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Tomorrow';
    } else {
      return `In ${diffDays} days`;
    }
  };

  const getReminderStatus = (task) => {
    const reminderDate = new Date(task.reminder);
    const now = new Date();
    
    if (task.status === 'completed') {
      return { type: 'completed', text: 'Completed', color: 'green' };
    } else if (reminderDate < now) {
      return { type: 'overdue', text: 'Overdue', color: 'red' };
    } else {
      return { type: 'upcoming', text: 'Upcoming', color: 'blue' };
    }
  };

  const ReminderCard = ({ task, showStatus = true }) => {
    const status = getReminderStatus(task);
    const reminderDate = new Date(task.reminder);
    
    return (
      <div className={`card hover:shadow-md transition-shadow duration-200 ${
        status.type === 'overdue' ? 'border-red-200 bg-red-50' : ''
      }`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Bell className={`w-5 h-5 ${
                status.type === 'overdue' ? 'text-red-500' : 
                status.type === 'completed' ? 'text-green-500' : 'text-blue-500'
              }`} />
              <h3 className="font-semibold text-gray-900">{task.title}</h3>
            </div>
            
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {task.description}
            </p>
            
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>
                  {reminderDate.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })} at {reminderDate.toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              
              <div className="flex items-center">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  task.priority === 'high' ? 'bg-red-100 text-red-800' :
                  task.priority === 'medium' ? 'bg-orange-100 text-orange-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {task.priority.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
          
          {showStatus && (
            <div className="ml-4">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                status.type === 'overdue' ? 'bg-red-100 text-red-800' :
                status.type === 'completed' ? 'bg-green-100 text-green-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {status.text}
              </span>
            </div>
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between text-xs text-gray-600">
            <span>Progress: {task.progress}%</span>
            <span>{formatReminderTime(task.reminder)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
            <div
              className={`h-1 rounded-full ${
                status.type === 'completed' ? 'bg-green-500' :
                status.type === 'overdue' ? 'bg-red-500' : 'bg-blue-500'
              }`}
              style={{ width: `${task.progress}%` }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Reminders</h2>
        <p className="text-gray-600">Manage your task reminders and notifications</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full mr-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-2xl font-bold text-red-600">{overdueReminders.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full mr-4">
              <Bell className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Upcoming</p>
              <p className="text-2xl font-bold text-blue-600">{upcomingReminders.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full mr-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-green-600">{pastReminders.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overdue Reminders */}
      {overdueReminders.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
            Overdue Reminders
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {overdueReminders.map(task => (
              <ReminderCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Reminders */}
      {upcomingReminders.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Bell className="w-5 h-5 text-blue-500 mr-2" />
            Upcoming Reminders (Next 7 Days)
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {upcomingReminders.map(task => (
              <ReminderCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      )}

      {/* Past Reminders */}
      {pastReminders.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
            Completed Reminders
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {pastReminders.map(task => (
              <ReminderCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      )}

      {/* No Reminders */}
      {tasksWithReminders.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Bell className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No reminders set</h3>
          <p className="text-gray-600">
            Add reminders to your tasks to stay on track with deadlines
          </p>
        </div>
      )}
    </div>
  );
};

export default Reminders;
