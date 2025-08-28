import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaQuestionCircle, FaTrophy, FaChartBar } from 'react-icons/fa';
import axios from 'axios';

const API = import.meta.env.VITE_BACKEND_URL;

const MockTestLanding = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const response = await axios.get(`${API}/api/mocktest/tests`);
        setTests(response.data.tests);
      } catch (error) {
        console.error('Error fetching tests:', error);
        setError('Failed to load tests');
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

  const getColorClasses = (category) => {
    const colors = {
      'pmp-basics': 'bg-blue-500 hover:bg-blue-600 border-blue-500',
      'pmp-advanced': 'bg-green-500 hover:bg-green-600 border-green-500',
      'cybersecurity-basics': 'bg-purple-500 hover:bg-purple-600 border-purple-500',
      'scrum-basics': 'bg-orange-500 hover:bg-orange-600 border-orange-500'
    };
    return colors[category] || 'bg-blue-500 hover:bg-blue-600 border-blue-500';
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    return `${minutes} minutes`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 mt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 mt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Mock Online Tests
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Assess your knowledge with our comprehensive mock tests. Practice with timed exams 
            and get detailed results to improve your performance.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <FaClock className="text-3xl text-blue-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Timed Tests</h3>
            <p className="text-gray-600 text-sm">Real exam-like experience with countdown timers</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <FaQuestionCircle className="text-3xl text-green-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Multiple Formats</h3>
            <p className="text-gray-600 text-sm">MCQs, True/False, and scenario-based questions</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <FaChartBar className="text-3xl text-purple-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Detailed Analytics</h3>
            <p className="text-gray-600 text-sm">Get insights into your strengths and weaknesses</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <FaTrophy className="text-3xl text-orange-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Performance Tracking</h3>
            <p className="text-gray-600 text-sm">Track your progress over time</p>
          </div>
        </div>

        {/* Test Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tests.map((test) => (
            <div key={test._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className={`h-2 ${getColorClasses(test.category).split(' ')[0]}`}></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{test.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{test.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center">
                    <FaClock className="mr-1" />
                    {formatDuration(test.duration)}
                  </span>
                  <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                    {test.difficulty}
                  </span>
                </div>

                <Link
                  to={`/mock-test/${test.category}`}
                  className={`block w-full text-center py-2 px-4 rounded font-medium text-white transition-colors ${getColorClasses(test.category)}`}
                >
                  Start Test
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/test-history"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">View Test History</h3>
            <p className="text-gray-600 mb-4">Review your previous test results and track your progress over time.</p>
            <div className="flex items-center text-blue-600 font-medium">
              View History
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link
            to="/analytics"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">Analytics Dashboard</h3>
            <p className="text-gray-600 mb-4">Get detailed insights into your performance, strengths, and areas for improvement.</p>
            <div className="flex items-center text-blue-600 font-medium">
              View Analytics
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MockTestLanding; 