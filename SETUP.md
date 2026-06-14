# To-Do Application - Setup Guide

This guide will walk you through setting up and running the full-stack To-Do application.

## ⚡ Quick Start (5 minutes)

### 1. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```
✅ Backend running on: `http://localhost:5000`

### 2. Frontend Setup (in a new terminal)
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the application
npm start
```
✅ Frontend running on: `http://localhost:3000`

---

## 📋 Detailed Setup Instructions

### Step 1: Prerequisites

**Required Software:**
- Node.js v14 or higher
  - Download: https://nodejs.org/
  - Verify: `node --version` and `npm --version`

- MongoDB (choose one)
  - **Local**: https://www.mongodb.com/try/download/community
  - **Cloud (Recommended)**: https://www.mongodb.com/cloud/atlas

### Step 2: MongoDB Setup

#### Option A: Local MongoDB

**Windows:**
1. Download MongoDB Community Edition
2. Run the installer
3. MongoDB will start automatically
4. Connection string: `mongodb://localhost:27017/todo-app`

**macOS:**
```bash
# Install via Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Stop MongoDB
brew services stop mongodb-community
```

**Linux (Ubuntu):**
```bash
# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Visit: https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project
4. Create a cluster (choose free tier)
5. Add a database user (username & password)
6. Get connection string (Drivers → Node.js)
7. Update `.env` file with connection string

### Step 3: Backend Configuration

1. **Navigate to backend:**
   ```bash
   cd backend
   ```

2. **Review `.env` file:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/todo-app
   PORT=5000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

3. **For MongoDB Atlas**, update MONGODB_URI:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app?retryWrites=true&w=majority
   ```

### Step 4: Install Backend Dependencies

```bash
cd backend
npm install
```

**Packages installed:**
- express: Web framework
- mongoose: MongoDB ODM
- cors: Cross-Origin Resource Sharing
- helmet: Security middleware
- morgan: HTTP logging
- dotenv: Environment variables

### Step 5: Start Backend Server

```bash
# From backend directory
npm start
```

**Expected output:**
```
╔═══════════════════════════════════════════╗
║     TO-DO APP SERVER STARTED             ║
║     Server running on port 5000          ║
║     Environment: development             ║
╚═══════════════════════════════════════════╝
```

✅ **Test backend:**
```bash
# Open browser or use curl
curl http://localhost:5000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### Step 6: Frontend Configuration

1. **Navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Review `.env` file:**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

### Step 7: Install Frontend Dependencies

```bash
cd frontend
npm install
```

**Packages installed:**
- react: UI library
- react-dom: React DOM rendering
- axios: HTTP client
- react-scripts: Build tools

### Step 8: Start Frontend Server

```bash
# From frontend directory
npm start
```

The application will automatically open in your browser at: `http://localhost:3000`

---

## 🎯 Features to Test

### 1. Add a Task
- Enter title: "Buy groceries"
- Enter description: "Milk, eggs, bread"
- Click "Add Task"
- ✅ Task appears in the list

### 2. Edit a Task
- Click "✏️ Edit" on any task
- Modify the title/description
- Click "Update Task"
- ✅ Task is updated

### 3. Mark as Complete
- Click the checkbox on a task
- ✅ Task is marked as completed
- Task appears with strikethrough

### 4. Delete a Task
- Click "🗑️ Delete" on a task
- Confirm the deletion
- ✅ Task is removed

### 5. Search Tasks
- Type in the search box: "groceries"
- ✅ Only matching tasks are shown

### 6. Filter Tasks
- Click "Completed" to show only completed tasks
- Click "Pending" to show only pending tasks
- Click "All Tasks" to show all tasks

### 7. Sort Tasks
- Select "Oldest First" from sort dropdown
- ✅ Tasks are sorted by creation date

---

## 🔧 Development Mode

### Run with Auto-reload

**Backend** (with nodemon):
```bash
cd backend
npm run dev
```

**Frontend** (automatic with React):
```bash
cd frontend
npm start
```

---

## 📊 API Endpoints Reference

### Health Check
```
GET http://localhost:5000/health
```

### Get All Tasks
```
GET http://localhost:5000/api/tasks
Query Parameters:
  - completed=true|false (Filter by status)
  - search=keyword (Search in title/description)
  - sortBy=newest|oldest (Sort order)
```

### Get Single Task
```
GET http://localhost:5000/api/tasks/:id
```

### Create Task
```
POST http://localhost:5000/api/tasks
Body:
{
  "title": "Task title",
  "description": "Task description"
}
```

### Update Task
```
PUT http://localhost:5000/api/tasks/:id
Body:
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true|false
}
```

### Delete Task
```
DELETE http://localhost:5000/api/tasks/:id
```

### Get Task Statistics
```
GET http://localhost:5000/api/tasks/stats
```

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "MongoDB connection failed"**
- Check MongoDB is running
- Verify connection string in `.env`
- Ensure username/password is correct (for Atlas)

**Error: "Port 5000 already in use"**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID [PID] /F

# Mac/Linux
lsof -i :5000
kill -9 [PID]
```

**Error: "Module not found"**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Frontend Issues

**Error: "Cannot find module 'axios'"**
```bash
cd frontend
npm install axios
```

**Error: "Cannot connect to backend"**
- Ensure backend is running (`npm start` from backend directory)
- Check `REACT_APP_API_URL` in `.env` matches backend URL
- Check firewall settings

**Port 3000 already in use:**
```bash
# The app will ask to run on port 3001 instead
# Or kill the process on port 3000
```

---

## 📦 Project Structure

```
.
├── backend/
│   ├── config/database.js
│   ├── controllers/taskController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   ├── .env
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── public/index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskItem.js
│   │   │   ├── TaskList.js
│   │   │   └── Alert.js
│   │   ├── pages/Home.js
│   │   ├── services/api.js
│   │   ├── styles/
│   │   ├── App.js
│   │   └── index.js
│   ├── .env
│   ├── package.json
│   └── .gitignore
│
├── README.md
└── SETUP.md (this file)
```

---

## 🚀 Next Steps

### Local Development
1. Make changes to code
2. Backend auto-reloads with `npm run dev`
3. Frontend auto-reloads on file save
4. Refresh browser to see changes

### Building for Production
```bash
# Backend
cd backend
npm run build  # or just npm start with NODE_ENV=production

# Frontend
cd frontend
npm run build
# Creates optimized production build in 'build' folder
```

### Deployment
See README.md for production deployment instructions on Heroku, Netlify, Vercel, etc.

---

## 💡 Tips & Best Practices

1. **Always check the console** for errors (Browser DevTools → Console tab)
2. **Use development tools** to inspect network requests (Network tab)
3. **MongoDB Compass** is great for viewing database data locally
4. **Use `.env` files** for sensitive configuration
5. **Test API endpoints** with Postman/Insomnia
6. **Enable CORS** properly to avoid cross-origin errors

---

## 📚 Useful Resources

- Node.js: https://nodejs.org/docs/
- Express.js: https://expressjs.com/
- MongoDB: https://docs.mongodb.com/
- React: https://react.dev/
- Mongoose: https://mongoosejs.com/
- Axios: https://axios-http.com/

---

## ✅ Checklist

- [ ] Node.js and npm installed
- [ ] MongoDB installed/configured
- [ ] Backend `.env` configured
- [ ] Frontend `.env` configured
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Backend server running (port 5000)
- [ ] Frontend application running (port 3000)
- [ ] Can create tasks
- [ ] Can edit tasks
- [ ] Can delete tasks
- [ ] Can mark tasks complete
- [ ] Can search tasks
- [ ] Can filter tasks
- [ ] API endpoints responding correctly

---

## 🎉 Congratulations!

Your full-stack To-Do application is now ready! Enjoy managing your tasks! 🚀
