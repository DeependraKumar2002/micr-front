import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { FaFacebook, FaGoogle } from "react-icons/fa";

const Signin = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup, isAuthenticated } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || "/";
      const courseData = location.state?.courseData;
      
      if (from === '/payment' && courseData) {
        navigate('/payment', { 
          state: { courseData },
          replace: true 
        });
      } else {
        navigate(from, { replace: true });
      }
    }
  }, [isAuthenticated, navigate, location]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { name, email, password } = formData;

    try {
      let result;
      if (isSignUp) {
        result = await signup(name, email, password);
      } else {
        result = await login(email, password);
      }

      if (result.success) {
        // Redirect to the page they were trying to access or home
        const from = location.state?.from?.pathname || "/";
        navigate(from, { replace: true });
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-0 md:px-8 lg:px-18 mt-8">
      <motion.div
        className={`w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-700 
        flex flex-col md:flex-row ${isSignUp ? "md:flex-row-reverse" : "md:flex-row"} h-[550px]`}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* FORM SIDE */}
        <div className="w-full md:w-1/2 p-6 sm:p-10 flex items-center justify-center">
          <div className="w-full">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg"
              >
                {error}
              </motion.div>
            )}

            <AnimatePresence mode="wait">
              {isSignUp ? (
                // SIGN UP FORM
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="text"
                      placeholder="Name"
                      className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="email"
                      placeholder="Email"
                      className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="password"
                      placeholder="Password"
                      className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      minLength={6}
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-blue-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-semibold rounded-lg transition flex items-center justify-center"
                    >
                      {loading ? (
                        <motion.div
                          className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                          initial={{ rotate: 0 }}
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
                        />
                      ) : (
                        "Sign Up"
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                // SIGN IN FORM
                <motion.div
                  key="signin"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Sign In</h2>
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="email"
                      placeholder="Email"
                      className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="password"
                      placeholder="Password"
                      className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                    />
                    <p className="text-sm text-right text-gray-600 mb-2 cursor-pointer hover:underline">
                      Forgot your password?
                    </p>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-blue-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-semibold rounded-lg transition flex items-center justify-center"
                    >
                      {loading ? (
                        <motion.div
                          className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                          initial={{ rotate: 0 }}
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
                        />
                      ) : (
                        "Sign In"
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT TOGGLE PANEL */}
        <motion.div
          key={isSignUp ? "back" : "front"}
          className={`w-full md:w-1/2 flex items-center justify-center text-white p-8 md:p-10
            ${isSignUp
              ? "bg-gradient-to-r from-cyan-500 to-blue-500"
              : "bg-gradient-to-r from-cyan-500 to-blue-500"
            }`}
          initial={{ opacity: 0, x: isSignUp ? 50 : -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">
              {isSignUp ? "Welcome Back!" : "Hello, Friend!"}
            </h2>
            <p className="mb-6 text-sm sm:text-base max-w-xs mx-auto">
              {isSignUp
                ? "To keep connected with us please login with your personal info"
                : "Enter your personal details and start journey with us"}
            </p>
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
                setFormData({ name: "", email: "", password: "" });
              }}
              className="px-6 py-2 border border-white rounded-full text-white hover:bg-white hover:text-pink-500 transition"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Signin;
