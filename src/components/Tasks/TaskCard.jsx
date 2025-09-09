import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  Edit, 
  Trash2, 
  Bell,
  MoreVertical
} from 'lucide-react';
import { useState } from 'react';

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
  const [showMenu, setShowMenu] = useState(false);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return 'priority-low';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '🟢';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    return deadlineDate < today && task.status !== 'completed';
  };

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const completedSubtasks = task.subtasks ? task.subtasks.filter(subtask => subtask.completed).length : 0;
  const totalSubtasks = task.subtasks ? task.subtasks.length : 0;
  const progressPercentage = task.progressPercentage || 0;

  return (
    <div className={`card hover:shadow-md transition-all duration-200 ${
      task.status === 'completed' ? 'opacity-75' : ''
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{getPriorityIcon(task.priority)}</span>
          <div>
            <h3 className={`font-semibold text-sm ${getPriorityColor(task.priority)}`}>
              {task.priority.toUpperCase()} PRIORITY
            </h3>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-gray-400 hover:text-gray-600 rounded"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
              <button
                onClick={() => {
                  onEdit(task);
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Task
              </button>
              <button
                onClick={() => {
                  onDelete(task.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Task
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Task Title */}
      <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
        {task.title}
      </h2>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {task.description}
      </p>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>Progress</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {completedSubtasks} of {totalSubtasks} subtasks completed
        </p>
      </div>

      {/* Deadline */}
      <div className="flex items-center text-sm text-gray-600 mb-3">
        <Calendar className="w-4 h-4 mr-2" />
        <span className={isOverdue(task.deadline) ? 'text-red-600 font-medium' : ''}>
          Due {formatDate(task.deadline)}
          {isOverdue(task.deadline) && ' (Overdue)'}
        </span>
        {!isOverdue(task.deadline) && task.status !== 'completed' && (
          <span className="ml-2 text-xs text-gray-500">
            ({getDaysUntilDeadline(task.deadline)} days left)
          </span>
        )}
      </div>

      {/* Reminder */}
      {task.reminder && (
        <div className="flex items-center text-sm text-blue-600 mb-3">
          <Bell className="w-4 h-4 mr-2" />
          <span>
            Reminder: {new Date(task.reminder).toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit'
            })}
          </span>
        </div>
      )}

      {/* Status Badge */}
      <div className="flex items-center justify-between mb-4">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          task.status === 'completed' 
            ? 'bg-green-100 text-green-800'
            : task.status === 'in-progress'
            ? 'bg-blue-100 text-blue-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {task.status.replace('-', ' ').toUpperCase()}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onToggle(task.id)}
          className={`flex items-center text-sm font-medium ${
            task.status === 'completed'
              ? 'text-green-600 hover:text-green-700'
              : 'text-gray-600 hover:text-gray-700'
          }`}
        >
          <CheckCircle className={`w-4 h-4 mr-2 ${
            task.status === 'completed' ? 'text-green-600' : 'text-gray-400'
          }`} />
          {task.status === 'completed' ? 'Completed' : 'Mark Complete'}
        </button>

        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
