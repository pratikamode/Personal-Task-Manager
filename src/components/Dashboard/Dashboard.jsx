import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  TrendingUp,
  Calendar,
  Target
} from 'lucide-react';
import SummaryCard from './SummaryCard';
import ProductivityChart from './ProductivityChart';
import PerformanceScore from './PerformanceScore';

const Dashboard = () => {
  const { tasks, analytics } = useApp();

  // Calculate task statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const pendingTasks = tasks.filter(task => task.status === 'pending').length;
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress').length;

  const highPriorityTasks = tasks.filter(task => task.priority === 'high').length;
  const mediumPriorityTasks = tasks.filter(task => task.priority === 'medium').length;
  const lowPriorityTasks = tasks.filter(task => task.priority === 'low').length;

  const overdueTasks = tasks.filter(task => {
    const deadline = new Date(task.deadline);
    const today = new Date();
    return deadline < today && task.status !== 'completed';
  }).length;

  const upcomingDeadlines = tasks.filter(task => {
    const deadline = new Date(task.deadline);
    const today = new Date();
    const threeDaysFromNow = new Date(today.getTime() + (3 * 24 * 60 * 60 * 1000));
    return deadline <= threeDaysFromNow && deadline >= today && task.status !== 'completed';
  }).length;

  const summaryCards = [
    {
      title: 'Total Tasks',
      value: totalTasks,
      icon: Target,
      color: 'blue',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Completed',
      value: completedTasks,
      icon: CheckCircle,
      color: 'green',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Pending',
      value: pendingTasks,
      icon: Clock,
      color: 'yellow',
      change: '-5%',
      changeType: 'negative'
    },
    {
      title: 'Overdue',
      value: overdueTasks,
      icon: AlertTriangle,
      color: 'red',
      change: '+2%',
      changeType: 'negative'
    }
  ];

  const priorityCards = [
    {
      title: 'High Priority',
      value: highPriorityTasks,
      color: 'red',
      icon: AlertTriangle
    },
    {
      title: 'Medium Priority',
      value: mediumPriorityTasks,
      color: 'orange',
      icon: Clock
    },
    {
      title: 'Low Priority',
      value: lowPriorityTasks,
      color: 'green',
      icon: CheckCircle
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, index) => (
          <SummaryCard key={index} {...card} />
        ))}
      </div>

      {/* Priority Overview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tasks by Priority</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {priorityCards.map((card, index) => (
            <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
              <div className={`p-3 rounded-full bg-${card.color}-100 mr-4`}>
                <card.icon className={`w-6 h-6 text-${card.color}-600`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts and Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Productivity Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Productivity</h3>
          <ProductivityChart data={analytics.dailyCompleted} type="daily" />
        </div>

        {/* Weekly Productivity Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Productivity</h3>
          <ProductivityChart data={analytics.weeklyCompleted} type="weekly" />
        </div>
      </div>

      {/* Performance Score */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Overview</h3>
        <PerformanceScore score={analytics.performanceScore} />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h3>
          <div className="flex items-center">
            <Calendar className="w-8 h-8 text-primary-600 mr-4" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{upcomingDeadlines}</p>
              <p className="text-sm text-gray-600">Tasks due in next 3 days</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">In Progress</h3>
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-green-600 mr-4" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{inProgressTasks}</p>
              <p className="text-sm text-gray-600">Tasks currently being worked on</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
