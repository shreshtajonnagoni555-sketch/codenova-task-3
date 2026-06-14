# Quick Reference Guide

## 🚀 Start Application (After Initial Setup)

### Terminal 1 - Backend
```bash
cd backend
npm start
```

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```

Application opens at: `http://localhost:3000`

---

## 📝 Common Commands

### Backend Commands
```bash
# Install dependencies
npm install

# Start server (production mode)
npm start

# Start server (development mode with auto-reload)
npm run dev

# Stop server
Ctrl + C
```

### Frontend Commands
```bash
# Install dependencies
npm install

# Start development server
npm start

# Create production build
npm run build

# Stop server
Ctrl + C
```

---

## 🔗 Important URLs

| Component | URL |
|-----------|-----|
| Frontend App | http://localhost:3000 |
| Backend Server | http://localhost:5000 |
| API Base URL | http://localhost:5000/api |
| Health Check | http://localhost:5000/health |

---

## 📡 API Quick Reference

### Test with cURL

**Create Task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"Test Description"}'
```

**Get All Tasks:**
```bash
curl http://localhost:5000/api/tasks
```

**Get Single Task:**
```bash
curl http://localhost:5000/api/tasks/[TASK_ID]
```

**Update Task:**
```bash
curl -X PUT http://localhost:5000/api/tasks/[TASK_ID] \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Task","completed":true}'
```

**Delete Task:**
```bash
curl -X DELETE http://localhost:5000/api/tasks/[TASK_ID]
```

**Get Statistics:**
```bash
curl http://localhost:5000/api/tasks/stats
```

---

## 🔍 Testing Checklist

- [ ] Backend server starts without errors
- [ ] Frontend loads successfully
- [ ] Can create a new task
- [ ] Can view all tasks
- [ ] Can edit a task
- [ ] Can mark task as complete
- [ ] Can mark task as pending
- [ ] Can delete a task
- [ ] Search functionality works
- [ ] Filter buttons work
- [ ] Sort dropdown works
- [ ] Task count updates correctly
- [ ] Success messages appear
- [ ] Error messages appear
- [ ] Responsive design on mobile

---

## 🐛 Quick Troubleshooting

**Backend won't start?**
```bash
# Kill process on port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID [PID] /F

# Mac/Linux
lsof -i :5000
kill -9 [PID]

# Then try npm start again
```

**Frontend can't find backend?**
- Check backend is running: `curl http://localhost:5000/health`
- Check `.env` file: `REACT_APP_API_URL=http://localhost:5000/api`
- Restart frontend: `npm start`

**MongoDB connection error?**
- Ensure MongoDB is running
- Check connection string in backend `.env`
- Verify database credentials (for Atlas)

---

## 📊 Database Connection

### Local MongoDB
```env
MONGODB_URI=mongodb://localhost:27017/todo-app
```

### MongoDB Atlas
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app?retryWrites=true&w=majority
```

---

## 🎨 Frontend Components

- **Navbar**: Displays app title and task statistics
- **TaskForm**: Add/edit tasks
- **TaskList**: Display filtered/searched tasks
- **TaskItem**: Individual task with actions
- **Alert**: Success/error notifications

---

## 🔐 Environment Variables

### Backend (.env)
- `MONGODB_URI`: Database connection string
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `CORS_ORIGIN`: Frontend URL for CORS

### Frontend (.env)
- `REACT_APP_API_URL`: Backend API URL

---

## 💾 Project Structure Summary

```
.
├── backend/          ← Node.js + Express
│   ├── config/       ← Database config
│   ├── models/       ← MongoDB schemas
│   ├── controllers/  ← Business logic
│   ├── routes/       ← API endpoints
│   └── middleware/   ← Middleware functions
│
├── frontend/         ← React.js
│   ├── src/
│   │   ├── components/  ← React components
│   │   ├── pages/       ← Page components
│   │   ├── services/    ← API service
│   │   └── styles/      ← CSS files
│   └── public/
│
├── README.md         ← Full documentation
└── SETUP.md         ← Setup instructions
```

---

## ⏱️ Typical Development Workflow

1. Make changes to backend files → Auto-reloads (with `npm run dev`)
2. Make changes to frontend files → Auto-reloads (with `npm start`)
3. Test in browser: `http://localhost:3000`
4. Check console for errors
5. Commit changes to git

---

## 🚀 Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Update `MONGODB_URI` to production database
- [ ] Update `CORS_ORIGIN` to production frontend URL
- [ ] Update `REACT_APP_API_URL` to production backend URL
- [ ] Remove development dependencies
- [ ] Build frontend: `npm run build`
- [ ] Test production build locally
- [ ] Deploy to hosting platform

---

## 📞 Need Help?

1. Check SETUP.md for detailed setup instructions
2. Check README.md for full documentation
3. Review browser console for errors
4. Check backend terminal for API errors
5. Use `curl` or Postman to test API

---

**Happy coding! 🎉**
