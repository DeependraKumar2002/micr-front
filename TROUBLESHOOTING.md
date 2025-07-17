# Troubleshooting Profile Update Issues

## Problem: "Save Changes" fails when updating profile

### Step 1: Check if Backend Server is Running

1. **Open a new terminal window**
2. **Navigate to the Backend directory:**
   ```bash
   cd Backend
   ```

3. **Install dependencies (if not done already):**
   ```bash
   npm install
   ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```

5. **You should see output like:**
   ```
   Server started on port 5000
   MongoDB connected
   ```

### Step 2: Check MongoDB Connection

Make sure MongoDB is running on your system:

**Windows:**
- Check if MongoDB service is running in Services
- Or start MongoDB manually

**Mac/Linux:**
```bash
sudo systemctl status mongod
# or
brew services list | grep mongodb
```

### Step 3: Check Environment Variables

1. **Create a `.env` file in the Backend directory:**
   ```bash
   cd Backend
   cp env.example .env
   ```

2. **Edit the `.env` file with your settings:**
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/micr_auth
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

### Step 4: Test Backend Connection

1. **Run the test script:**
   ```bash
   cd Backend
   node test-server.js
   ```

2. **You should see:**
   ```
   Testing backend connection...
   Backend is running!
   ```

### Step 5: Check Browser Console

1. **Open browser developer tools (F12)**
2. **Go to Console tab**
3. **Try to save profile changes**
4. **Look for error messages**

### Step 6: Common Error Messages and Solutions

#### "Network error: Cannot connect to backend server"
- **Solution:** Start the backend server with `npm run dev`

#### "MongoDB connection error"
- **Solution:** Start MongoDB service

#### "JWT_SECRET is not defined"
- **Solution:** Create `.env` file with JWT_SECRET

#### "Email is already taken"
- **Solution:** Use a different email address

#### "Token is not valid"
- **Solution:** Log out and log back in

### Step 7: Verify Frontend is Connected

1. **Make sure frontend is running:**
   ```bash
   cd Frontend
   npm run dev
   ```

2. **Check if frontend can reach backend:**
   - Open browser to `http://localhost:5000`
   - Should see some response (even if it's an error)

### Step 8: Complete Setup Checklist

- [ ] Backend server running on port 5000
- [ ] MongoDB running and connected
- [ ] `.env` file created with proper values
- [ ] Frontend running on different port
- [ ] User is logged in with valid token
- [ ] No CORS errors in browser console

### Step 9: Debug Mode

If still having issues, enable debug logging:

1. **In browser console, run:**
   ```javascript
   localStorage.setItem('debug', 'true');
   ```

2. **Refresh page and try again**
3. **Check console for detailed error messages**

### Step 10: Manual API Test

Test the API directly using curl or Postman:

```bash
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Test User","email":"test@example.com"}'
```

## Still Having Issues?

1. **Check the terminal where backend is running for error messages**
2. **Check browser console for JavaScript errors**
3. **Verify all dependencies are installed:**
   ```bash
   cd Backend && npm install
   cd ../Frontend && npm install
   ```
4. **Try restarting both frontend and backend servers**

## Quick Fix Commands

```bash
# Kill all Node processes (if needed)
pkill -f node

# Start fresh
cd Backend && npm install && npm run dev
# In another terminal:
cd Frontend && npm install && npm run dev
``` 