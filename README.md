# Habit Tracker - Full-Stack Web Application

A modern, full-featured habit tracking application built with the MERN stack (MongoDB, Express, React, Node.js) featuring JWT authentication, beautiful UI with Tailwind CSS, and comprehensive habit management.

## Features

### Authentication
- **User Registration & Login** with JWT tokens
- **Secure Password Hashing** using bcryptjs
- **Protected Routes** with authentication middleware
- **Persistent Sessions** with localStorage

### Habit Management
- **Create Habits** with custom names, descriptions, frequencies, and colors
- **Track Progress** with visual 7-day completion history
- **Toggle Completion** for any day
- **Delete Habits** with confirmation
- **Real-time Updates** with optimistic UI updates

### User Experience
- **Modern UI** with Tailwind CSS and Lucide icons
- **Responsive Design** works on desktop, tablet, and mobile
- **Loading States** and error handling
- **Smooth Animations** and transitions

## Tech Stack

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## Project Structure

```
FDull-Stack/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js  # Authentication logic
│   │   │   └── habitController.js # Habit CRUD operations
│   │   ├── middleware/
│   │   │   └── auth.js            # JWT verification
│   │   ├── models/
│   │   │   ├── User.js            # User schema
│   │   │   └── Habit.js           # Habit schema
│   │   ├── routes/
│   │   │   ├── auth.js            # Auth routes
│   │   │   └── habits.js          # Habit routes
│   │   └── server.js              # Express server setup
│   ├── .env                       # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── HabitCard.js       # Habit display component
│   │   │   ├── HabitForm.js       # Create habit form
│   │   │   └── Navbar.js          # Navigation bar
│   │   ├── context/
│   │   │   └── AuthContext.js     # Authentication context
│   │   ├── pages/
│   │   │   ├── Dashboard.js       # Main dashboard
│   │   │   ├── Login.js           # Login page
│   │   │   └── Register.js        # Registration page
│   │   ├── services/
│   │   │   └── api.js             # API service layer
│   │   ├── App.js                 # Main app component
│   │   └── index.js               # Entry point
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/habit-tracker
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Habits
- `GET /api/habits` - Get all user habits (protected)
- `POST /api/habits` - Create a new habit (protected)
- `PUT /api/habits/:id` - Update a habit (protected)
- `DELETE /api/habits/:id` - Delete a habit (protected)
- `POST /api/habits/:id/toggle` - Toggle habit completion (protected)

## Usage

1. **Register** a new account or **login** with existing credentials
2. **Create habits** by clicking the "New Habit" button
3. **Track progress** by marking habits as complete each day
4. **View history** with the 7-day visual tracker on each habit card
5. **Manage habits** by editing or deleting them as needed

## Security Features

- Passwords are hashed using bcryptjs with salt rounds
- JWT tokens for stateless authentication
- Protected API routes with authentication middleware
- CORS configuration for secure cross-origin requests
- Input validation on both client and server

## Future Enhancements

- [ ] Habit streaks and statistics
- [ ] Calendar view for habit tracking
- [ ] Habit categories and tags
- [ ] Social features (share habits, compete with friends)
- [ ] Email notifications and reminders
- [ ] Dark mode
- [ ] Export data to CSV/PDF
- [ ] Mobile app (React Native)

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

MIT License - feel free to use this project for learning or personal use.

## Author

Built as a demonstration of full-stack web development skills with modern technologies.
