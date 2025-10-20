# Quick Start Guide

## 🚀 Your Application is Running!

### Access Points

- **Frontend (React)**: http://localhost:3000
- **Backend (API)**: http://localhost:5000

### Current Status

✅ Backend server running on port 5000
✅ Frontend development server running on port 3000
✅ MongoDB connection configured
✅ All dependencies installed

## 📝 Quick Test

### 1. Register a New User

1. Open http://localhost:3000 in your browser
2. You'll be redirected to the login page
3. Click "Sign up" to create a new account
4. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
5. Click "Sign Up"

### 2. Create Your First Habit

1. After registration, you'll be on the Dashboard
2. Click the "New Habit" button
3. Fill in:
   - Habit Name: Morning Exercise
   - Description: 30 minutes of cardio
   - Frequency: Daily
   - Color: Choose your favorite
4. Click "Create Habit"

### 3. Track Your Progress

1. Click "Mark as Complete" to track today's completion
2. View the 7-day history on the habit card
3. Create more habits to track multiple activities

## 🛠️ Development Commands

### Backend
```bash
cd backend
npm run dev    # Start with nodemon (auto-reload)
npm start      # Start without auto-reload
```

### Frontend
```bash
cd frontend
npm start      # Start development server
npm run build  # Build for production
```

## 📦 What's Included

### Backend Features
- ✅ User authentication with JWT
- ✅ Password hashing with bcryptjs
- ✅ RESTful API endpoints
- ✅ MongoDB integration with Mongoose
- ✅ CORS enabled for frontend communication
- ✅ Protected routes with middleware

### Frontend Features
- ✅ Modern React with Hooks
- ✅ React Router for navigation
- ✅ Context API for state management
- ✅ Tailwind CSS for styling
- ✅ Lucide icons
- ✅ Responsive design
- ✅ Protected and public routes

## 🔧 Troubleshooting

### MongoDB Connection Issues

If you see MongoDB connection errors:

1. **Using Local MongoDB**:
   - Make sure MongoDB is installed and running
   - Start MongoDB: `mongod`
   - Check `.env` file has: `MONGODB_URI=mongodb://localhost:27017/habit-tracker`

2. **Using MongoDB Atlas**:
   - Create a free cluster at https://www.mongodb.com/cloud/atlas
   - Get your connection string
   - Update `.env` with your Atlas connection string

### Port Already in Use

If port 3000 or 5000 is already in use:

- **Frontend**: The React app will prompt to use another port
- **Backend**: Change `PORT` in `.env` file and update API_URL in `frontend/src/services/api.js`

### CORS Errors

If you see CORS errors:
- Make sure backend is running on port 5000
- Check that `cors()` middleware is enabled in `backend/src/server.js`

## 📚 API Endpoints

### Authentication
```
POST /api/auth/register  - Register new user
POST /api/auth/login     - Login user
GET  /api/auth/me        - Get current user (requires auth)
```

### Habits
```
GET    /api/habits           - Get all habits (requires auth)
POST   /api/habits           - Create habit (requires auth)
PUT    /api/habits/:id       - Update habit (requires auth)
DELETE /api/habits/:id       - Delete habit (requires auth)
POST   /api/habits/:id/toggle - Toggle completion (requires auth)
```

## 🎨 Customization

### Change Colors
Edit `frontend/tailwind.config.js` to customize the color scheme.

### Add New Features
- Backend: Add new routes in `backend/src/routes/`
- Frontend: Add new components in `frontend/src/components/`

## 📖 Next Steps

1. Explore the codebase
2. Add more features (see README.md for ideas)
3. Deploy to production (Heroku, Vercel, Netlify)
4. Add tests (Jest, React Testing Library)

## 🎉 Enjoy Building!

You now have a fully functional full-stack application with authentication and CRUD operations. Happy coding!
