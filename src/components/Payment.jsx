import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API = import.meta.env.VITE_BACKEND_URL;

const courseData = {
  'pmp-certification-training': {
    title: "PMP® Certification Training",
    price: 999,
    instructor: "John Doe",
    duration: "4 Weeks",
    level: "Intermediate level",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
  'advanced-executive-program-in-cybersecurity': {
    title: "Advanced Executive Program in Cybersecurity",
    price: 1499,
    instructor: "Dr. Alice Gupta",
    duration: "6 Months",
    level: "Advanced level",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  },
  'certified-scrummaster-csm': {
    title: "Certified ScrumMaster® (CSM)",
    price: 799,
    instructor: "Michael Smith",
    duration: "3 Days",
    level: "Beginner level",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  }
};

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Payment = () => {
  const { courseSlug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/signin', { state: { from: location } });
      return;
    }

    const courseInfo = courseData[courseSlug];
    if (!courseInfo) {
      setError('Course not found');
      return;
    }
    setCourse(courseInfo);
  }, [courseSlug, isAuthenticated, navigate, location]);

  const handlePayment = async () => {
    if (!course) return;

    setLoading(true);
    setError('');

    try {
      const res = await loadRazorpay();
      if (!res) {
        setError("Razorpay SDK failed to load");
        return;
      }

      // Call backend to create order
      const response = await axios.post(`${API}/api/payment/create-order`, {
        amount: course.price,
        currency: "INR",
        receipt: `receipt_${courseSlug}_${Date.now()}`
      });

      if (!response.data.success || !response.data.orderId) {
        setError("Failed to create order: " + (response.data.error || "Unknown error"));
        return;
      }

             const options = {
         key: process.env.VITE_RAZORPAY_KEY_ID || "rzp_test_YourTestKey", // Replace with your actual Razorpay Test Key
         amount: response.data.amount,
        currency: response.data.currency,
        name: course.title,
        description: "Course Enrollment",
        image: course.image,
        order_id: response.data.orderId,
        handler: async function (paymentResponse) {
          try {
            // Verify payment with backend
            const verifyResponse = await axios.post(`${API}/api/payment/verify-payment`, {
              razorpay_order_id: paymentResponse.razorpay_order_id,
              razorpay_payment_id: paymentResponse.razorpay_payment_id,
              razorpay_signature: paymentResponse.razorpay_signature,
              courseSlug: courseSlug,
              amount: course.price
            });

            if (verifyResponse.data.success) {
              // Create enrollment
              const enrollmentResponse = await axios.post(`${API}/api/enrollment/create-enrollment`, {
                courseSlug: courseSlug,
                paymentId: paymentResponse.razorpay_payment_id,
                orderId: paymentResponse.razorpay_order_id,
                amount: course.price
              });

              if (enrollmentResponse.data.success) {
                alert("Payment successful! You are now enrolled in the course.");
                navigate(`/course-videos/${courseSlug}`);
              } else {
                setError("Failed to create enrollment: " + enrollmentResponse.data.error);
              }
            } else {
              setError("Payment verification failed: " + verifyResponse.data.error);
            }
          } catch (error) {
            console.error("Payment verification error:", error);
            setError("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: ""
        },
        theme: {
          color: "#1d4ed8"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      setError("Failed to initiate payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Error</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={() => navigate('/courses')}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition duration-200"
            >
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Complete Your Enrollment</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Course Details */}
              <div>
                <h2 className="text-xl font-semibold mb-4">Course Details</h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <img src={course.image} alt="Course" className="w-16 h-16 rounded" />
                    <div>
                      <h3 className="font-semibold">{course.title}</h3>
                      <p className="text-gray-600">by {course.instructor}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Level:</span>
                      <span>{course.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price:</span>
                      <span className="font-semibold text-green-600">₹{course.price}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Summary */}
              <div>
                <h2 className="text-xl font-semibold mb-4">Payment Summary</h2>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between">
                    <span>Course Fee:</span>
                    <span>₹{course.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span>₹0</span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span>₹{course.price}</span>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="w-full mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                >
                  {loading ? 'Processing...' : `Pay ₹${course.price}`}
                </button>

                <p className="text-xs text-gray-500 mt-4 text-center">
                  By completing this payment, you agree to our terms and conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment; 