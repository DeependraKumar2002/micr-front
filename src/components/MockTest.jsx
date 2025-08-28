import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaClock, FaCheck, FaTimes, FaArrowLeft, FaArrowRight, FaFlag } from 'react-icons/fa';
import axios from 'axios';

const API = import.meta.env.VITE_BACKEND_URL;

const MockTest = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());
  const [testStartTime, setTestStartTime] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);

  // Fetch test data from backend
  useEffect(() => {
    const fetchTest = async () => {
      try {
        const response = await axios.get(`${API}/api/mocktest/tests/${testId}`);
        if (response.data.success) {
          const testData = response.data.test;
          setTest(testData);
          setTimeLeft(testData.duration);
        } else {
          setError('Test not found');
        }
      } catch (error) {
        console.error('Error fetching test:', error);
        setError('Failed to load test');
      } finally {
        setLoading(false);
      }
    };

    fetchTest();
  }, [testId]);

  // Tab switching detection
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && !isSubmitted && testStartTime) {
        setTabSwitchCount(prev => prev + 1);
        if (tabSwitchCount >= 2) {
          // Auto-submit after 2 tab switches
          handleSubmit();
        }
      }
    };

    const handleBeforeUnload = (e) => {
      if (!isSubmitted && testStartTime) {
        e.preventDefault();
        e.returnValue = 'Are you sure you want to leave? Your test will be submitted automatically.';
        return 'Are you sure you want to leave? Your test will be submitted automatically.';
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isSubmitted, testStartTime, tabSwitchCount]);

  // Timer effect
  useEffect(() => {
    if (!test || isSubmitted) return;

    // Set test start time
    setTestStartTime(Date.now());

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [test, isSubmitted]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleFlagQuestion = (questionId) => {
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const handleSubmit = async () => {
    if (isSubmitting || isSubmitted) return;
    
    setIsSubmitting(true);
    
    try {
      const timeTaken = testStartTime ? Math.floor((Date.now() - testStartTime) / 1000) : 0;
      
      // Create a complete answers array
      const completeAnswers = test.questions.map((_, index) => selectedAnswers[index]);
      
      // Submit to backend
      const response = await axios.post(`${API}/api/mocktest/submit`, {
        testId: test._id, // Use the actual test ID from database
        answers: completeAnswers,
        timeTaken: timeTaken
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.data.success) {
        setIsSubmitted(true);
      } else {
        console.error('Failed to submit test:', response.data.error);
        // Still show results even if backend submission fails
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error('Error submitting test:', error);
      // Still show results even if backend submission fails
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    test.questions.forEach((question, index) => {
      const userAnswer = selectedAnswers[index];
      if (userAnswer !== undefined && userAnswer === question.correctAnswer) {
        correct++;
      }
    });
    return {
      correct,
      total: test.questions.length,
      percentage: Math.round((correct / test.questions.length) * 100)
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Test...</h2>
          <p className="text-gray-600 mb-4">Please wait while we fetch the test details.</p>
          <button
            onClick={() => navigate('/mock-test')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Back to Tests
          </button>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error: {error}</h2>
          <p className="text-gray-600 mb-4">The requested test could not be loaded.</p>
          <button
            onClick={() => navigate('/mock-test')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Back to Tests
          </button>
        </div>
      </div>
    );
  }

  if (!test) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Test Not Found</h2>
          <p className="text-gray-600 mb-4">The requested test could not be found.</p>
          <button
            onClick={() => navigate('/mock-test')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Back to Tests
          </button>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    const score = calculateScore();
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Test Results</h1>
            
            {/* Score Summary */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Your Score</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{score.correct}</div>
                  <div className="text-gray-600">Correct Answers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">{score.total}</div>
                  <div className="text-gray-600">Total Questions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{score.percentage}%</div>
                  <div className="text-gray-600">Success Rate</div>
                </div>
              </div>
            </div>

            {/* Question Review */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">Question Review</h2>
              {test.questions.map((question, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer !== undefined && userAnswer === question.correctAnswer;
                
                return (
                  <div key={index} className="border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-semibold text-lg">Question {index + 1}</h3>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        userAnswer === undefined 
                          ? 'bg-gray-100 text-gray-800'
                          : isCorrect 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {userAnswer === undefined 
                          ? 'Not Answered' 
                          : isCorrect 
                          ? 'Correct' 
                          : 'Incorrect'}
                      </div>
                    </div>
                    
                    <p className="text-gray-900 mb-4">{question.question}</p>
                    
                    <div className="space-y-2 mb-4">
                      {question.options.map((option, optionIndex) => (
                        <div
                          key={optionIndex}
                          className={`p-3 rounded border ${
                            optionIndex === question.correctAnswer
                              ? 'bg-green-50 border-green-200'
                              : optionIndex === userAnswer && !isCorrect
                              ? 'bg-red-50 border-red-200'
                              : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div className="flex items-center">
                            {optionIndex === question.correctAnswer && (
                              <FaCheck className="text-green-600 mr-2" />
                            )}
                            {optionIndex === userAnswer && !isCorrect && (
                              <FaTimes className="text-red-600 mr-2" />
                            )}
                            <span>{option}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {userAnswer !== undefined && !isCorrect && (
                      <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                        <p className="text-blue-800">
                          <strong>Explanation:</strong> {question.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Success Message */}
            {score.percentage >= 80 && (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="text-2xl mr-3">🏆</div>
                  <div>
                    <h3 className="text-lg font-semibold text-green-800">Congratulations!</h3>
                    <p className="text-green-700">You've earned a certificate for your excellent performance!</p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/mock-test')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Take Another Test
              </button>
              <button
                onClick={() => navigate('/test-history')}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                View Test History
              </button>
              <button
                onClick={() => navigate('/courses')}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Back to Courses
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = test.questions[currentQuestion];

  return (
   <div className="min-h-screen bg-gray-50">
  {/* Header with Timer */}
  <div className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        
        {/* Left Side: Test Title & Progress */}
        <div className="text-left w-full md:w-auto mb-3 md:mb-0">
          <h1 className="text-2xl font-bold text-gray-900">{test.title}</h1>
          <p className="text-sm text-gray-500 mt-1">
            Question <span className="font-semibold">{currentQuestion + 1}</span> of <span className="font-semibold">{test.questions.length}</span>
          </p>
   </div>

        {/* Right Side: Timer */}
        <div className="flex justify-start md:justify-end">
          <div className="flex items-center bg-red-100 text-red-700 px-4 py-2 rounded-lg shadow-sm">
            <FaClock className="mr-2 text-lg" />
            <span className="font-mono text-lg font-semibold">{formatTime(timeLeft)}</span>
          
        </div>
      </div>
    </div>
  </div>
</div>



      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Question */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Question {currentQuestion + 1}
              </h2>
              <button
                onClick={() => handleFlagQuestion(currentQuestion)}
                className={`p-2 rounded ${
                  flaggedQuestions.has(currentQuestion)
                    ? 'bg-yellow-100 text-yellow-600'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                <FaFlag />
              </button>
            </div>
            
            <p className="text-gray-900 text-lg mb-6">{currentQ.question}</p>
            
            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <div
                  key={index}
                  onClick={() => handleAnswerSelect(currentQuestion, index)}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedAnswers[currentQuestion] === index
                      ? 'bg-blue-50 border-blue-500'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                      selectedAnswers[currentQuestion] === index
                        ? 'bg-blue-500 border-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedAnswers[currentQuestion] === index && (
                        <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                      )}
                    </div>
                    <span>{option}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col md:flex-row items-center justify-between">

            {/* {previous Button details} */}
            <button
              onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
              className=" items-center px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hidden md:flex"
            >
              <FaArrowLeft className="mr-2" />
              Previous
            </button>
            
            {/* Question Navigation */}
            <div className="flex space-x-2 w-[85vw] md:ml-20">
              {test.questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-full md:w-10 h-10 rounded-full text-sm font-medium ${
                    index === currentQuestion
                      ? 'bg-blue-600 text-white'
                      : selectedAnswers[index] !== undefined
                      ? 'bg-green-100 text-green-800'
                      : flaggedQuestions.has(index)
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {/* {button for the submit and next} */}
            <div className="flex items-center space-x-2 pt-10 md:pt-0">
              {/* {previous Button details} */}
            <button
              onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
              className="flex items-center px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed block md:hidden"
            >
              <FaArrowLeft className="mr-2" />
              Previous
            </button>
              {currentQuestion < test.questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestion(prev => Math.min(test.questions.length - 1, prev + 1))}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Next
                  <FaArrowRight className="ml-2" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="flex items-center px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-semibold"
                >
                  Submit Test
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockTest; 