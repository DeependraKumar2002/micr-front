import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
const API = import.meta.env.VITE_BACKEND_URL
console.log(API)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Set up axios default headers when token changes
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('token', token);
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
    }
  }, [token]);

  // Verify token on app startup
  useEffect(() => {
    const verifyToken = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          // Set the token first so axios headers are set
          setToken(storedToken);
          
          // Verify token with backend
          const response = await axios.get(`${API}/api/auth/verify`, {
            headers: { Authorization: `Bearer ${storedToken}` }
          });
          
          if (response.data.user) {
            setUser(response.data.user);
          }
        } catch (error) {
          console.error('Token verification failed:', error);
          // Only logout if it's a 401 error (invalid token)
          if (error.response?.status === 401) {
            logout();
          } else {
            // For other errors (network, server issues), try to get user from localStorage
            // or keep the user logged in but don't set user data
            console.log('Keeping user logged in despite verification error');
            // Try to get user data from localStorage as fallback
            const userData = localStorage.getItem('user');
            if (userData) {
              try {
                setUser(JSON.parse(userData));
              } catch (e) {
                console.log('Could not parse user data from localStorage');
              }
            }
          }
        }
      }
      setLoading(false);
    };

    verifyToken();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API}/api/auth/signin`, {
        email,
        password
      });
      
      const { token: newToken, user: userData } = response.data;
      setToken(newToken);
      setUser(userData);
      // Store user data in localStorage as backup
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await axios.post(`${API}/api/auth/signup`, {
        name,
        email,
        password
      });
      
      const { token: newToken, user: userData } = response.data;
      setToken(newToken);
      setUser(userData);
      // Store user data in localStorage as backup
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Signup failed' 
      };
    }
  };

  const updateProfile = async (name, email) => {
    try {
      console.log('Sending profile update request:', { name, email });
      const response = await axios.put(`${API}/api/auth/profile`, {
        name,
        email
      });
      
      console.log('Profile update response:', response.data);
      const updatedUser = response.data.user;
      setUser(updatedUser);
      // Update localStorage
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return { success: true, message: response.data.message };
    } catch (error) {
      console.error('Profile update error:', error);
      
      if (error.code === 'ERR_NETWORK') {
        return { 
          success: false, 
          error: 'Network error: Cannot connect to backend server. Please make sure the server is running on http://localhost:5000' 
        };
      }
      
      if (error.response) {
        // Server responded with error status
        return { 
          success: false, 
          error: error.response.data?.message || `Server error: ${error.response.status}` 
        };
      }
      
      return { 
        success: false, 
        error: error.message || 'Failed to update profile' 
      };
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      const response = await axios.put(`${API}/api/auth/change-password`, {
        currentPassword,
        newPassword
      });
      
      return { success: true, message: response.data.message };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to change password' 
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    updateProfile,
    changePassword,
    logout,
    isAuthenticated: !!token
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 