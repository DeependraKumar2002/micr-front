import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  FaChartLine, 
  FaTrophy, 
  FaClock, 
  FaCheckCircle, 
  FaTimesCircle, 
  FaCalendarAlt,
  FaBrain,
  FaArrowUp,
  FaArrowDown,
  FaMinus
} from 'react-icons/fa';

const API = import.meta.env.VITE_BACKEND_URL;

const AnalyticsDashboard = () => {
  const { isAuthenticated } = useAuth();
  const [analytics, setAnalytics] = useState({
    totalTests: 0,
    averageScore: 0,
    bestScore: 0,
    totalTime: 0,
    categoryPerformance: {},
    recentTests: [],
    improvementTrend: [],
    strengths: [],
    weaknesses: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(`${API}/api/mocktest/analytics`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        setAnalytics(response.data.analytics);
      } catch (error) {
        console.error('Error fetching analytics:', error);
        setError('Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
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

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-4">Please sign in to view your analytics dashboard.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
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
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your performance and identify areas for improvement.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <FaTrophy className="text-3xl text-yellow-500 mr-4" />
              <div>
                <p className="text-sm text-gray-600">Total Tests</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.totalTests}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <FaChartLine className="text-3xl text-blue-500 mr-4" />
              <div>
                <p className="text-sm text-gray-600">Average Score</p>
                <p className={`text-2xl font-bold ${getScoreColor(analytics.averageScore)}`}>
                  {analytics.averageScore}%
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <FaChartLine className="text-3xl text-green-500 mr-4" />
              <div>
                <p className="text-sm text-gray-600">Best Score</p>
                <p className="text-2xl font-bold text-green-600">{analytics.bestScore}%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <FaClock className="text-3xl text-purple-500 mr-4" />
              <div>
                <p className="text-sm text-gray-600">Total Time</p>
                <p className="text-2xl font-bold text-gray-900">{formatTime(analytics.totalTime)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Category Performance */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Category Performance</h2>
            <div className="space-y-4">
              {Object.entries(analytics.categoryPerformance).map(([category, data]) => (
                <div key={category} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 capitalize">
                      {category.replace('-', ' ')}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreBadge(data.averageScore)}`}>
                      {data.averageScore}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Tests: {data.testCount}</span>
                    <span>Best: {data.bestScore}%</span>
                    <span>Avg Time: {formatTime(data.averageTime)}</span>
                  </div>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getScoreColor(data.averageScore).replace('text-', 'bg-')}`}
                      style={{ width: `${data.averageScore}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Tests */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Tests</h2>
            <div className="space-y-3">
              {analytics.recentTests.map((test, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${
                      test.score >= 80 ? 'bg-green-500' : test.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <p className="font-medium text-gray-900">{test.title}</p>
                      <p className="text-sm text-gray-600">{test.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${getScoreColor(test.score)}`}>{test.score}%</p>
                    <p className="text-sm text-gray-600">{formatTime(test.time)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Improvement Trend */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Improvement Trend</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <FaChartLine className="text-4xl text-green-500 mr-2" />
                {analytics.improvementTrend.overall > 0 ? (
                  <FaArrowUp className="text-green-500" />
                ) : analytics.improvementTrend.overall < 0 ? (
                  <FaArrowDown className="text-red-500" />
                ) : (
                  <FaMinus className="text-gray-500" />
                )}
              </div>
              <p className="text-sm text-gray-600">Overall Trend</p>
              <p className={`text-lg font-semibold ${
                analytics.improvementTrend.overall > 0 ? 'text-green-600' : 
                analytics.improvementTrend.overall < 0 ? 'text-red-600' : 'text-gray-600'
              }`}>
                {analytics.improvementTrend.overall > 0 ? '+' : ''}{analytics.improvementTrend.overall}%
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <FaCalendarAlt className="text-4xl text-blue-500 mr-2" />
                {analytics.improvementTrend.monthly > 0 ? (
                  <FaArrowUp className="text-green-500" />
                ) : analytics.improvementTrend.monthly < 0 ? (
                  <FaArrowDown className="text-red-500" />
                ) : (
                  <FaMinus className="text-gray-500" />
                )}
              </div>
              <p className="text-sm text-gray-600">This Month</p>
              <p className={`text-lg font-semibold ${
                analytics.improvementTrend.monthly > 0 ? 'text-green-600' : 
                analytics.improvementTrend.monthly < 0 ? 'text-red-600' : 'text-gray-600'
              }`}>
                {analytics.improvementTrend.monthly > 0 ? '+' : ''}{analytics.improvementTrend.monthly}%
              </p>
            </div>
            <div className="text-center">
              <FaBrain className="text-4xl text-purple-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Learning Rate</p>
              <p className="text-lg font-semibold text-purple-600">{analytics.improvementTrend.learningRate}%</p>
            </div>
          </div>
        </div>

        {/* Strengths and Weaknesses */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Strengths</h2>
            <div className="space-y-3">
              {analytics.strengths.map((strength, index) => (
                <div key={index} className="flex items-center p-3 bg-green-50 rounded-lg">
                  <FaCheckCircle className="text-green-500 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{strength.topic}</p>
                    <p className="text-sm text-gray-600">Average: {strength.averageScore}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Areas for Improvement</h2>
            <div className="space-y-3">
              {analytics.weaknesses.map((weakness, index) => (
                <div key={index} className="flex items-center p-3 bg-red-50 rounded-lg">
                  <FaTimesCircle className="text-red-500 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{weakness.topic}</p>
                    <p className="text-sm text-gray-600">Average: {weakness.averageScore}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Performance Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Score Distribution</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Excellent (80%+)</span>
                  <span className="text-sm font-medium text-green-600">
                    {analytics.recentTests.filter(test => test.score >= 80).length} tests
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Good (60-79%)</span>
                  <span className="text-sm font-medium text-yellow-600">
                    {analytics.recentTests.filter(test => test.score >= 60 && test.score < 80).length} tests
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Needs Improvement (&lt;60%)</span>
                  <span className="text-sm font-medium text-red-600">
                    {analytics.recentTests.filter(test => test.score < 60).length} tests
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Study Time Analysis</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Average Time per Test</span>
                  <span className="text-sm font-medium text-blue-600">
                    {analytics.totalTests > 0 ? formatTime(Math.floor(analytics.totalTime / analytics.totalTests)) : 'N/A'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Study Time</span>
                  <span className="text-sm font-medium text-purple-600">
                    {formatTime(analytics.totalTime)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tests This Month</span>
                  <span className="text-sm font-medium text-green-600">
                    {analytics.recentTests.filter(test => {
                      const testDate = new Date(test.date);
                      const thirtyDaysAgo = new Date();
                      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
                      return testDate >= thirtyDaysAgo;
                    }).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
          <h2 className="text-xl font-semibold mb-4">Smart Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold mb-3 flex items-center">
                <FaCheckCircle className="mr-2" />
                Focus Areas
              </h3>
              <ul className="space-y-2 text-sm">
                {analytics.weaknesses.slice(0, 3).map((weakness, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Practice more {weakness.topic} questions (Target: 75%+)</span>
                  </li>
                ))}
                {analytics.weaknesses.length === 0 && (
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Great job! Keep maintaining your current performance</span>
                  </li>
                )}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 flex items-center">
                <FaTrophy className="mr-2" />
                Next Steps
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Take more advanced tests to challenge yourself</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Review incorrect answers to learn from mistakes</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Set weekly study goals to maintain consistency</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 flex items-center">
                <FaBrain className="mr-2" />
                Learning Tips
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Take tests regularly to track progress</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Focus on time management during tests</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Review explanations for all questions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard; 