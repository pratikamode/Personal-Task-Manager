const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
let users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    avatarUrl: null,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    avatarUrl: null,
    createdAt: '2024-01-02T00:00:00Z'
  }
];

let tasks = [
  {
    id: 1,
    title: 'Complete project proposal',
    description: 'Write and submit the quarterly project proposal for Q1 2024',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    deadline: '2024-01-15',
    progressPercentage: 65,
    reminderTime: '2024-01-14T09:00:00',
    userId: 1,
    createdAt: '2024-01-10T10:00:00',
    subtasks: [
      { id: 1, title: 'Research market trends', completed: true },
      { id: 2, title: 'Draft initial proposal', completed: true },
      { id: 3, title: 'Review with team', completed: false },
      { id: 4, title: 'Finalize and submit', completed: false }
    ]
  },
  {
    id: 2,
    title: 'Update website content',
    description: 'Refresh the homepage and about page content',
    priority: 'MEDIUM',
    status: 'PENDING',
    deadline: '2024-01-20',
    progressPercentage: 30,
    reminderTime: null,
    userId: 1,
    createdAt: '2024-01-12T14:30:00',
    subtasks: [
      { id: 1, title: 'Review current content', completed: true },
      { id: 2, title: 'Write new copy', completed: false },
      { id: 3, title: 'Update images', completed: false }
    ]
  }
];

let currentUserId = 1; // Default user for demo

// Auth endpoints
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    res.json({
      token: 'mock-jwt-token-' + user.id,
      user: userWithoutPassword
    });
  } else {
    res.status(400).json('Invalid email or password');
  }
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  const existingUser = users.find(u => u.email === email);
  
  if (existingUser) {
    res.status(400).json('User with this email already exists');
    return;
  }
  
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    avatarUrl: null,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  const { password: _, ...userWithoutPassword } = newUser;
  
  res.json({
    token: 'mock-jwt-token-' + newUser.id,
    user: userWithoutPassword
  });
});

// Task endpoints
app.get('/api/tasks', (req, res) => {
  const userTasks = tasks.filter(task => task.userId === currentUserId);
  res.json(userTasks);
});

app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    ...req.body,
    userId: currentUserId,
    createdAt: new Date().toISOString(),
    subtasks: req.body.subtasks || []
  };
  tasks.push(newTask);
  res.json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId && t.userId === currentUserId);
  
  if (taskIndex === -1) {
    res.status(404).json('Task not found');
    return;
  }
  
  tasks[taskIndex] = { ...tasks[taskIndex], ...req.body };
  res.json(tasks[taskIndex]);
});

app.delete('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId && t.userId === currentUserId);
  
  if (taskIndex === -1) {
    res.status(404).json('Task not found');
    return;
  }
  
  tasks.splice(taskIndex, 1);
  res.json({ success: true });
});

app.patch('/api/tasks/:id/toggle', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId && t.userId === currentUserId);
  
  if (!task) {
    res.status(404).json('Task not found');
    return;
  }
  
  task.status = task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
  task.progressPercentage = task.status === 'COMPLETED' ? 100 : 0;
  
  res.json(task);
});

app.get('/api/tasks/stats', (req, res) => {
  const userTasks = tasks.filter(task => task.userId === currentUserId);
  const stats = {
    totalTasks: userTasks.length,
    pendingTasks: userTasks.filter(t => t.status === 'PENDING').length,
    inProgressTasks: userTasks.filter(t => t.status === 'IN_PROGRESS').length,
    completedTasks: userTasks.filter(t => t.status === 'COMPLETED').length
  };
  res.json(stats);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock Backend Server running on http://localhost:${PORT}`);
  console.log(`📱 Frontend should be running on http://localhost:5174`);
  console.log(`\n🔑 Test Credentials:`);
  console.log(`   Email: john@example.com | Password: password123`);
  console.log(`   Email: jane@example.com | Password: password123`);
  console.log(`\n✨ Full-stack application is now running!`);
});
