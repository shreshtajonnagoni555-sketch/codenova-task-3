# Full-Stack To-Do Web Application

A modern, feature-rich To-Do application built with React.js (frontend), Node.js & Express.js (backend), and MongoDB (database). The application provides a complete task management system with real-time updates, filtering, searching, and sorting capabilities.

## 🚀 Features

### Frontend Features
- ✨ Modern and responsive user interface
- 📱 Fully responsive design (desktop, tablet, mobile)
- ➕ Add new tasks with title and description
- ✏️ Edit existing tasks
- 🗑️ Delete tasks with confirmation dialog
- ✓ Mark tasks as completed or pending
- 🔍 Search tasks by title or description
- 🎯 Filter tasks (All, Completed, Pending)
- 📊 Sort tasks (Newest First, Oldest First)
- 📈 Task statistics (total, completed, pending)
- ⚠️ Loading indicators and error messages
- 📢 Success/error notifications
- 🎨 Beautiful UI with smooth animations
- 🎛️ Real-time UI updates without page reload

### Backend Features
- 🔐 RESTful API with proper error handling
- ✓ CRUD operations for tasks
- 🔒 Input validation and sanitization
- 🛡️ Security features (Helmet, CORS)
- 📊 Morgan logging middleware
- 📝 Comprehensive error handling
- 🏗️ MVC architecture
- 🗄️ MongoDB integration with Mongoose
- 📊 Task statistics endpoint
- 🔍 Advanced filtering and searching

## 📋 Project Structure

```
.
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection configuration
│   ├── controllers/
│   │   └── taskController.js    # Task business logic
│   ├── middleware/
│   │   ├── errorHandler.js      # Error handling middleware
│   │   └── validation.js        # Input validation middleware
│   ├── models/
│   │   └── Task.js              # MongoDB Task schema
│   ├── routes/
│   │   └── taskRoutes.js        # API routes
│   ├── server.js                # Express server entry point
│   ├── .env                     # Environment variables
│   └── package.json             # Backend dependencies
│
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML entry point
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation bar component
│   │   │   ├── TaskForm.js      # Task form component
│   │   │   ├── TaskItem.js      # Individual task component
│   │   │   ├── TaskList.js      # Task list component
│   │   │   └── Alert.js         # Alert notification component
│   │   ├── pages/
│   │   │   └── Home.js          # Main home page
│   │   ├── services/
│   │   │   └── api.js           # Axios API configuration
│   │   ├── styles/
│   │   │   ├── App.css          # Global styles
│   │   │   ├── Navbar.css       # Navbar styles
│   │   │   ├── TaskForm.css     # Form styles
│   │   │   ├── TaskList.css     # List styles
│   │   │   ├── TaskItem.css     # Item styles
│   │   │   ├── Alert.css        # Alert styles
│   │   │   └── Home.css         # Home page styles
│   │   ├── App.js               # Main App component
│   │   ├── index.js             # React entry point
│   │   └── .env                 # Environment variables
│   └── package.json             # Frontend dependencies
│
└── README.md                    # This file
```

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks with optional filtering |
| GET | `/api/tasks/:id` | Get a single task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Edit `.env` file and set your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb://localhost:27017/todo-app
   # For MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app
   
   PORT=5000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start the backend server:**
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

   ✅ Server will start on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Edit `.env` file:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

   ✅ Application will open on `http://localhost:3000`

## 🗄️ Database Setup

### MongoDB Local Setup

1. **Install MongoDB** (if not installed)
   - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Follow installation instructions for your OS

2. **Start MongoDB service:**
   - **Windows:** MongoDB should start automatically, or run:
     ```bash
     net start MongoDB
     ```
   - **Mac:** 
     ```bash
     brew services start mongodb-community
     ```
   - **Linux:**
     ```bash
     sudo systemctl start mongod
     ```

### MongoDB Atlas Setup (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Add a database user
4. Get connection string
5. Update `MONGODB_URI` in backend `.env` file

## 📝 Task Schema

```javascript
{
  _id: ObjectId,
  title: String (required, max 100),
  description: String (max 500),
  completed: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## 🎯 Usage Examples

### Creating a Task
```javascript
// POST /api/tasks
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread, and butter",
  "completed": false
}
```

### Updating a Task
```javascript
// PUT /api/tasks/[id]
{
  "title": "Buy groceries",
  "description": "Updated description",
  "completed": true
}
```

### Filtering Tasks
```javascript
// GET /api/tasks?completed=true  (Only completed tasks)
// GET /api/tasks?completed=false (Only pending tasks)
// GET /api/tasks?search=shopping  (Search by title/description)
// GET /api/tasks?sortBy=oldest    (Sort by oldest first)
```

## 🔐 Security Features

- **Helmet.js**: Protects against common web vulnerabilities
- **CORS**: Configured to accept requests from frontend only
- **Input Validation**: Server-side validation for all inputs
- **Error Handling**: Comprehensive error handling without exposing sensitive info
- **Environment Variables**: Sensitive data stored in `.env` files
- **Morgan**: HTTP request logging for debugging

## 🚀 Production Deployment

### Backend Deployment (Heroku/Railway/Render)

1. **Create production build:**
   ```bash
   npm run build
   ```

2. **Update environment variables** on hosting platform

3. **Deploy:**
   - Follow platform-specific instructions
   - Ensure `NODE_ENV=production` is set

### Frontend Deployment (Vercel/Netlify)

1. **Build the React app:**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder** to your hosting platform

3. **Update `REACT_APP_API_URL`** to point to production backend URL

## 📊 Performance Optimization

- Lazy loading of components
- Efficient state management with React Hooks
- Debounced search requests
- Optimized CSS with minimal repaints
- Responsive image loading
- Minified production builds

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify MongoDB connection string
- Check `.env` file configuration

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend `.env`
- Verify CORS settings in backend

### MongoDB connection error
- Check MongoDB service is running
- Verify connection string format
- Ensure database user has correct permissions

## 📚 Technologies Used

### Frontend
- React.js 18
- Axios
- CSS3
- React Hooks

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Helmet
- Morgan
- CORS

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please create an issue on the GitHub repository.

## 🎉 Acknowledgments

- React documentation
- Express.js documentation
- MongoDB Mongoose documentation
- Community contributions

---

**Happy Task Managing! 🚀**
