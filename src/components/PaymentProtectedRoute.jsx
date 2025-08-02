import React, { useState, useEffect } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API = import.meta.env.VITE_BACKEND_URL;

const PaymentProtectedRoute = ({ children }) => {
  const { courseSlug } = useParams();
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const [enrollmentStatus, setEnrollmentStatus] = useState(null);
  const [checkingEnrollment, setCheckingEnrollment] = useState(true);

  useEffect(() => {
    const checkEnrollment = async () => {
      if (!isAuthenticated || !courseSlug) {
        setCheckingEnrollment(false);
        return;
      }

      try {
        const response = await axios.get(`${API}/api/enrollment/check-enrollment/${courseSlug}`);
        setEnrollmentStatus(response.data.isEnrolled);
      } catch (error) {
        console.error('Error checking enrollment:', error);
        setEnrollmentStatus(false);
      } finally {
        setCheckingEnrollment(false);
      }
    };

    checkEnrollment();
  }, [isAuthenticated, courseSlug]);

  if (loading || checkingEnrollment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login page with the return url
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  if (!enrollmentStatus) {
    // Redirect to payment page
    return <Navigate to={`/payment/${courseSlug}`} state={{ from: location }} replace />;
  }

  return children;
};

export default PaymentProtectedRoute; 