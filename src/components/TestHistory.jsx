import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { FaTrophy, FaClock, FaChartBar, FaEye } from 'react-icons/fa';

const API = import.meta.env.VITE_BACKEND_URL;

const TestHistory = () => {
  const { isAuthenticated } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchHistory = async () => {
      try {
        const response = await axios.get(`${API}/api/mocktest/history`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        setResults(response.data.results);
      } catch (error) {
        console.error('Error fetching test history:', error);
        setError('Failed to load test history');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [isAuthenticated]);

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (percentage) => {
    if (percentage >= 80) return 'bg-green-100 text-green-800';
    if (percentage >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center ">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-4">Please sign in to view your test history.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center mt-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Test History</h1>
          <p className="text-gray-600">Track your progress and performance across all mock tests.</p>
        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-gray-400 text-6xl mb-4">📊</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No Test Results Yet</h2>
            <p className="text-gray-600 mb-6">Start taking mock tests to see your results here.</p>
            <button
              onClick={() => window.location.href = '/mock-test'}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Take Your First Test
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {results.map((result) => (
              <div key={result._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {result.test?.title || 'Test'}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {formatDate(result.completedAt)}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreBadge(result.score.percentage)}`}>
                    {result.score.percentage}%
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center">
                    <FaTrophy className="text-yellow-500 mr-2" />
                    <span className="text-sm text-gray-600">
                      Score: {result.score.correct}/{result.score.total}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <FaChartBar className={`mr-2 ${getScoreColor(result.score.percentage)}`} />
                    <span className={`text-sm font-medium ${getScoreColor(result.score.percentage)}`}>
                      {result.score.percentage}% Success
                    </span>
                  </div>
                  <div className="flex items-center">
                    <FaClock className="text-blue-500 mr-2" />
                    <span className="text-sm text-gray-600">
                      Time: {formatTime(result.timeTaken)}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600">
                      Category: {result.test?.category || 'N/A'}
                    </span>
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => window.location.href = `/mock-test/result/${result._id}`}
                    className="flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    <FaEye className="mr-1" />
                    View Details
                  </button>
                  {result.score.percentage >= 80 && (
                    <button
                      onClick={() => window.open(`${import.meta.env.VITE_BACKEND_URL}/api/mocktest/certificate/${result._id}`, '_blank')}
                      className="flex items-center text-green-600 hover:text-green-700 text-sm font-medium"
                    >
                      📄 Certificate
                    </button>
                  )}
                  <button
                    onClick={() => window.open(`${import.meta.env.VITE_BACKEND_URL}/api/mocktest/report/${result._id}`, '_blank')}
                    className="flex items-center text-purple-600 hover:text-purple-700 text-sm font-medium"
                  >
                    📊 Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Statistics */}
        {results.length > 0 && (
          <div className="mt-12 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{results.length}</div>
                <div className="text-gray-600">Tests Taken</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {Math.round(results.reduce((acc, r) => acc + r.score.percentage, 0) / results.length)}%
                </div>
                <div className="text-gray-600">Average Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  {Math.max(...results.map(r => r.score.percentage))}%
                </div>
                <div className="text-gray-600">Best Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">
                  {Math.round(results.reduce((acc, r) => acc + r.timeTaken, 0) / results.length / 60)}m
                </div>
                <div className="text-gray-600">Avg Time</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestHistory; 