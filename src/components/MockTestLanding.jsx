import React from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaQuestionCircle, FaTrophy, FaChartBar } from 'react-icons/fa';

const MockTestLanding = () => {
  const testCategories = [
    {
      id: 'pmp-basics',
      title: 'PMP® Basics',
      description: 'Test your knowledge of Project Management fundamentals',
      duration: '30 minutes',
      questions: 25,
      difficulty: 'Beginner',
      color: 'blue'
    },
    {
      id: 'pmp-advanced',
      title: 'PMP® Advanced',
      description: 'Advanced project management concepts and scenarios',
      duration: '45 minutes',
      questions: 35,
      difficulty: 'Advanced',
      color: 'green'
    },
    {
      id: 'cybersecurity-basics',
      title: 'Cybersecurity Basics',
      description: 'Fundamental cybersecurity concepts and practices',
      duration: '30 minutes',
      questions: 25,
      difficulty: 'Beginner',
      color: 'purple'
    },
    {
      id: 'scrum-basics',
      title: 'Scrum Basics',
      description: 'Agile and Scrum framework fundamentals',
      duration: '25 minutes',
      questions: 20,
      difficulty: 'Beginner',
      color: 'orange'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-500 hover:bg-blue-600 border-blue-500',
      green: 'bg-green-500 hover:bg-green-600 border-green-500',
      purple: 'bg-purple-500 hover:bg-purple-600 border-purple-500',
      orange: 'bg-orange-500 hover:bg-orange-600 border-orange-500'
    };
    return colors[color] || colors.blue;
  };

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
          {testCategories.map((test) => (
            <div key={test.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className={`h-2 ${getColorClasses(test.color).split(' ')[0]}`}></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{test.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{test.description}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <FaClock className="mr-2" />
                    <span>{test.duration}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaQuestionCircle className="mr-2" />
                    <span>{test.questions} questions</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      test.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {test.difficulty}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/mock-test/${test.id}`}
                  className={`block w-full text-center py-2 px-4 rounded-md text-white font-medium transition-colors ${getColorClasses(test.color)}`}
                >
                  Start Test
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Test Instructions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Before You Start:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Ensure you have a stable internet connection</li>
                <li>• Find a quiet environment to focus</li>
                <li>• Have your calculator ready if needed</li>
                <li>• Read each question carefully</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">During the Test:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Timer will be visible throughout the test</li>
                <li>• You can review and change answers</li>
                <li>• Test auto-submits when time expires</li>
                <li>• Don't refresh the page during the test</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/test-history"
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-md hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">View Test History</h3>
            <p className="text-blue-100">Check your previous test results and performance</p>
          </Link>
          
          <Link
            to="/analytics"
            className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-md hover:from-purple-600 hover:to-purple-700 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">Analytics Dashboard</h3>
            <p className="text-purple-100">Track your progress and identify improvement areas</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MockTestLanding; 