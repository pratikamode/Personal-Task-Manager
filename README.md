# Personal Task Manager - Full Stack Application

A comprehensive task management application built with React frontend and Spring Boot backend, integrated with MySQL database.

## 🚀 Features

### Frontend (React)
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Authentication**: User registration, login, and session management
- **Task Management**: Create, edit, delete, and organize tasks
- **Dashboard**: Visual analytics and task statistics
- **Calendar View**: Monthly calendar with task integration
- **Reminders**: Task reminder management
- **User Isolation**: Each user sees only their own tasks

### Backend (Spring Boot)
- **REST API**: Comprehensive RESTful API endpoints
- **JWT Authentication**: Secure token-based authentication
- **MySQL Integration**: Persistent data storage with JPA/Hibernate
- **User Management**: User registration and authentication
- **Task CRUD**: Complete task management operations
- **Security**: Spring Security with CORS configuration

## 🛠 Tech Stack

### Frontend
- **React 19.1.1** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **Vite** - Build tool

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.2.0** - Framework
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - Data access
- **MySQL 8.0** - Database
- **JWT** - Token-based authentication
- **Maven** - Dependency management

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **Java 17** or higher
- **Maven 3.6+**
- **MySQL 8.0** or higher

## 🚀 Quick Start

### 1. Database Setup

1. **Install MySQL** and start the service
2. **Run the database setup script**:
   ```bash
   mysql -u root -p < backend/database-setup.sql
   ```
3. **Update database credentials** in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### 2. Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies and run**:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   The backend API will be available at `http://localhost:8080`

### 3. Frontend Setup

1. **Navigate to project root**:
   ```bash
   cd ..  # (if you're in backend directory)
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173` or `http://localhost:5174`

## 🔧 Configuration

### Backend Configuration

Update `backend/src/main/resources/application.properties`:

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/taskmanager
spring.datasource.username=root
spring.datasource.password=your_password

# JWT
jwt.secret=mySecretKey
jwt.expiration=86400000

# CORS
spring.web.cors.allowed-origins=http://localhost:3000,http://localhost:5173,http://localhost:5174
```

### Frontend Configuration

Update `src/services/api.js` if needed:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## 📊 Database Schema

### Users Table
- `id` (Primary Key)
- `name` (VARCHAR)
- `email` (VARCHAR, Unique)
- `password` (VARCHAR, Encrypted)
- `avatar_url` (VARCHAR, Optional)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Tasks Table
- `id` (Primary Key)
- `title` (VARCHAR)
- `description` (TEXT)
- `priority` (ENUM: LOW, MEDIUM, HIGH)
- `status` (ENUM: PENDING, IN_PROGRESS, COMPLETED)
- `deadline` (DATE)
- `progress_percentage` (INTEGER)
- `reminder_time` (TIMESTAMP, Optional)
- `user_id` (Foreign Key)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Subtasks Table
- `id` (Primary Key)
- `title` (VARCHAR)
- `is_completed` (BOOLEAN)
- `task_id` (Foreign Key)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## 🔐 Authentication

The application uses JWT-based authentication:

1. **Register** a new user account
2. **Login** with email and password
3. **JWT token** is automatically stored and used for API requests
4. **Logout** clears the token and user data

### Sample Users (for testing)
- **Email**: `john@example.com` | **Password**: `password123`
- **Email**: `jane@example.com` | **Password**: `password123`

## 📱 Usage

### 1. Authentication
- Register a new account or login with existing credentials
- The application will redirect to the dashboard after successful authentication

### 2. Task Management
- **Create Tasks**: Click "Add Task" to create new tasks
- **Edit Tasks**: Click the edit button on any task card
- **Delete Tasks**: Click the delete button to remove tasks
- **Toggle Status**: Click the checkbox to mark tasks as complete/incomplete

### 3. Dashboard
- View task statistics and analytics
- See productivity charts and performance scores
- Monitor upcoming deadlines and in-progress tasks

### 4. Calendar
- View tasks in monthly calendar format
- Click on dates to see tasks for that day
- Create tasks directly from the calendar

### 5. Reminders
- View upcoming task reminders
- See overdue tasks
- Track completed reminders

## 🧪 Testing

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
npm run test
```

## 🚀 Production Deployment

### Backend
```bash
cd backend
mvn clean package
java -jar target/personal-task-manager-1.0.0.jar
```

### Frontend
```bash
npm run build
# Deploy the 'dist' folder to your web server
```

## 📁 Project Structure

```
PersonelTaskManager/
├── backend/                 # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/taskmanager/personal/
│   │       ├── config/      # Configuration classes
│   │       ├── controller/  # REST controllers
│   │       ├── dto/         # Data Transfer Objects
│   │       ├── entity/      # JPA entities
│   │       ├── repository/  # Data access layer
│   │       ├── security/    # Security components
│   │       ├── service/     # Business logic
│   │       └── util/        # Utility classes
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── database-setup.sql
│   └── pom.xml
├── src/                     # React frontend
│   ├── components/          # React components
│   ├── context/            # React context for state management
│   ├── services/           # API service layer
│   └── ...
├── package.json
└── README.md
```

## 🔧 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify MySQL is running
   - Check database credentials in application.properties
   - Ensure database exists and is accessible

2. **CORS Issues**
   - Check allowed origins in SecurityConfig.java
   - Verify frontend URL is included in CORS configuration

3. **JWT Token Issues**
   - Check JWT secret and expiration settings
   - Verify token is being sent in Authorization header

4. **Port Conflicts**
   - Backend runs on port 8080 by default
   - Frontend runs on port 5173/5174 by default
   - Change ports in configuration if needed

### Logs

Enable debug logging:
```properties
# Backend
logging.level.com.taskmanager.personal=DEBUG

# Frontend
# Check browser console for errors
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the troubleshooting section
- Review the logs for error messages
- Ensure all prerequisites are installed correctly

---

**Happy Task Managing! 🎯**