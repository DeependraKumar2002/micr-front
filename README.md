# MICR Application - Login/Logout Functionality

This project implements a complete authentication system with login/logout functionality for the MICR (Medical Imaging and Clinical Radiology) application.

## Features Implemented

### ✅ Authentication System
- **User Registration**: Sign up with name, email, and password
- **User Login**: Sign in with email and password
- **JWT Token Authentication**: Secure token-based authentication
- **Token Verification**: Automatic token validation on app startup
- **Logout Functionality**: Secure logout with token removal

### ✅ Frontend Features
- **Authentication Context**: Global state management for user authentication
- **Protected Routes**: Routes that require authentication to access
- **User Profile**: Profile page with user information and settings
- **Responsive Design**: Mobile-friendly authentication forms
- **Error Handling**: Comprehensive error messages and validation
- **Loading States**: Loading spinners and disabled states during requests

### ✅ Backend Features
- **User Model**: MongoDB schema with name, email, and hashed password
- **Authentication Routes**: Signup, signin, verify, and profile endpoints
- **Password Hashing**: Secure password encryption using bcrypt
- **JWT Middleware**: Token verification middleware for protected routes
- **CORS Support**: Cross-origin resource sharing enabled

## Project Structure

```
MICR/
├── Backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── env.example
└── Frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header/
    │   │   │   └── Nav.jsx
    │   │   ├── registation/
    │   │   │   └── signin.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── UserProfile.jsx
    │   │   └── Profile.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   └── App.jsx
    └── package.json
```

## Setup Instructions

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `env.example` to `.env`
   - Update the values in `.env`:
     ```env
     PORT=5000
     MONGO_URI=mongodb://localhost:27017/micr_auth
     JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
     NODE_ENV=development
     ```

4. **Start MongoDB:**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas (cloud service)

5. **Start the backend server:**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd Frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication Routes

- **POST** `/api/auth/signup` - Register a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- **POST** `/api/auth/signin` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- **GET** `/api/auth/verify` - Verify JWT token (requires Authorization header)
- **GET** `/api/auth/profile` - Get user profile (requires Authorization header)

## Usage

### User Registration
1. Navigate to `/signin`
2. Click "Sign Up" to switch to registration form
3. Fill in name, email, and password
4. Submit the form

### User Login
1. Navigate to `/signin`
2. Enter email and password
3. Submit the form
4. Upon successful login, you'll be redirected to the home page

### Accessing Protected Routes
- Exam pages (`/Radiologyt`, `/Radiologyp`, `/micr2`, `/essential`, `/viva`) require authentication
- If not logged in, you'll be redirected to the login page
- After login, you'll be redirected back to the originally requested page

### User Profile
- Click on your name in the navigation bar to access the profile dropdown
- Select "Profile Settings" to view/edit your profile
- Use the logout button to sign out

### Logout
- Click on your name in the navigation bar
- Select "Logout" from the dropdown menu
- You'll be redirected to the home page

## Security Features

- **Password Hashing**: Passwords are encrypted using bcrypt
- **JWT Tokens**: Secure token-based authentication
- **Token Expiration**: Tokens expire after 1 hour
- **Protected Routes**: Server-side route protection
- **Input Validation**: Client and server-side validation
- **CORS Protection**: Cross-origin requests properly handled

## Dependencies

### Backend
- `express`: Web framework
- `mongoose`: MongoDB ODM
- `bcryptjs`: Password hashing
- `jsonwebtoken`: JWT token handling
- `cors`: Cross-origin resource sharing
- `dotenv`: Environment variable management

### Frontend
- `react`: UI library
- `react-router-dom`: Client-side routing
- `axios`: HTTP client
- `framer-motion`: Animation library
- `react-icons`: Icon library

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check your `MONGO_URI` in the `.env` file

2. **JWT Secret Error**
   - Make sure `JWT_SECRET` is set in your `.env` file
   - Use a strong, unique secret key

3. **CORS Errors**
   - Backend CORS is configured for development
   - Update CORS settings for production

4. **Token Verification Fails**
   - Check if the token is properly stored in localStorage
   - Verify the JWT secret matches between frontend and backend

## Future Enhancements

- [ ] Password reset functionality
- [ ] Email verification
- [ ] Social media login (Google, Facebook)
- [ ] Two-factor authentication
- [ ] User roles and permissions
- [ ] Session management
- [ ] Account deletion
- [ ] Profile picture upload

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. 