import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaClock, FaCheck, FaTimes, FaArrowLeft, FaArrowRight, FaFlag } from 'react-icons/fa';

const MockTest = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  
  // Sample test data - in real app, this would come from backend
  const testData = {
    'pmp-basics': {
      title: 'PMP® Basics Test',
      duration: 30 * 60, // 30 minutes in seconds
      questions: [
        {
          id: 1,
          question: "What is the primary purpose of a Project Charter?",
          options: [
            "To assign team members",
            "To authorize the project and assign the project manager",
            "To create the project schedule",
            "To define the project budget"
          ],
          correctAnswer: 1,
          explanation: "The Project Charter formally authorizes the project and gives the project manager the authority to apply organizational resources to project activities."
        },
        {
          id: 2,
          question: "Which process group includes the processes required to establish the scope of the project?",
          options: [
            "Initiating",
            "Planning",
            "Executing",
            "Monitoring and Controlling"
          ],
          correctAnswer: 1,
          explanation: "The Planning process group includes processes required to establish the scope of the project, refine the objectives, and define the course of action required to attain the objectives."
        },
        {
          id: 3,
          question: "What is a Work Breakdown Structure (WBS)?",
          options: [
            "A hierarchical decomposition of the total scope of work",
            "A project schedule",
            "A risk register",
            "A stakeholder register"
          ],
          correctAnswer: 0,
          explanation: "A WBS is a hierarchical decomposition of the total scope of work to be carried out by the project team to accomplish the project objectives and create the required deliverables."
        },
        {
          id: 4,
          question: "Which of the following is NOT a constraint in the triple constraint triangle?",
          options: [
            "Scope",
            "Time",
            "Cost",
            "Quality"
          ],
          correctAnswer: 3,
          explanation: "The triple constraint triangle includes Scope, Time, and Cost. Quality is a separate consideration."
        },
        {
          id: 5,
          question: "What is the purpose of a Risk Register?",
          options: [
            "To track project expenses",
            "To document identified risks and their characteristics",
            "To assign team roles",
            "To create the project schedule"
          ],
          correctAnswer: 1,
          explanation: "A Risk Register is a document that contains the results of risk analysis and risk response planning."
        },
        {
          id: 6,
          question: "What is the difference between a project and a program?",
          options: [
            "A project is temporary, a program is permanent",
            "A program consists of multiple related projects",
            "A project has a larger scope than a program",
            "There is no difference"
          ],
          correctAnswer: 1,
          explanation: "A program is a group of related projects managed in a coordinated way to obtain benefits not available from managing them individually."
        },
        {
          id: 7,
          question: "Which document defines the project scope, deliverables, and acceptance criteria?",
          options: [
            "Project Charter",
            "Scope Statement",
            "Work Breakdown Structure",
            "Project Management Plan"
          ],
          correctAnswer: 1,
          explanation: "The Scope Statement defines the project scope, deliverables, and acceptance criteria."
        },
        {
          id: 8,
          question: "What is the purpose of a Stakeholder Register?",
          options: [
            "To track project costs",
            "To identify and document project stakeholders",
            "To create the project schedule",
            "To manage project risks"
          ],
          correctAnswer: 1,
          explanation: "A Stakeholder Register identifies and documents project stakeholders and their information."
        },
        {
          id: 9,
          question: "Which process group involves coordinating people and resources?",
          options: [
            "Initiating",
            "Planning",
            "Executing",
            "Monitoring and Controlling"
          ],
          correctAnswer: 2,
          explanation: "The Executing process group involves coordinating people and resources to carry out the project plan."
        },
        {
          id: 10,
          question: "What is a milestone in project management?",
          options: [
            "A significant point in the project",
            "A project deliverable",
            "A project risk",
            "A project constraint"
          ],
          correctAnswer: 0,
          explanation: "A milestone is a significant point or event in the project."
        }
      ]
    },
    'pmp-advanced': {
      title: 'PMP® Advanced Test',
      duration: 45 * 60, // 45 minutes in seconds
      questions: [
        {
          id: 1,
          question: "In Earned Value Management, what does SPI stand for?",
          options: [
            "Schedule Performance Index",
            "Scope Performance Index",
            "Schedule Planning Index",
            "Scope Planning Index"
          ],
          correctAnswer: 0,
          explanation: "SPI stands for Schedule Performance Index, which measures schedule efficiency."
        },
        {
          id: 2,
          question: "What is the formula for Schedule Performance Index (SPI)?",
          options: [
            "SPI = EV / PV",
            "SPI = PV / EV",
            "SPI = AC / EV",
            "SPI = EV / AC"
          ],
          correctAnswer: 0,
          explanation: "SPI = EV / PV, where EV is Earned Value and PV is Planned Value."
        },
        {
          id: 3,
          question: "What is the formula for Cost Performance Index (CPI)?",
          options: [
            "CPI = EV / AC",
            "CPI = AC / EV",
            "CPI = PV / AC",
            "CPI = AC / PV"
          ],
          correctAnswer: 0,
          explanation: "CPI = EV / AC, where EV is Earned Value and AC is Actual Cost."
        },
        {
          id: 4,
          question: "What is the Estimate at Completion (EAC) formula?",
          options: [
            "EAC = BAC / CPI",
            "EAC = AC + ETC",
            "EAC = BAC + CV",
            "All of the above"
          ],
          correctAnswer: 3,
          explanation: "EAC can be calculated using multiple formulas depending on the situation."
        },
        {
          id: 5,
          question: "What is the difference between a risk and an issue?",
          options: [
            "A risk is future, an issue is current",
            "An issue is future, a risk is current",
            "There is no difference",
            "A risk is always negative, an issue can be positive"
          ],
          correctAnswer: 0,
          explanation: "A risk is a potential future event, while an issue is a current problem."
        },
        {
          id: 6,
          question: "What is the purpose of a Change Control Board (CCB)?",
          options: [
            "To approve or reject changes",
            "To manage project risks",
            "To create the project schedule",
            "To assign team members"
          ],
          correctAnswer: 0,
          explanation: "A Change Control Board reviews and approves or rejects change requests."
        },
        {
          id: 7,
          question: "What is the formula for Variance at Completion (VAC)?",
          options: [
            "VAC = BAC - EAC",
            "VAC = EAC - BAC",
            "VAC = AC - EV",
            "VAC = PV - AC"
          ],
          correctAnswer: 0,
          explanation: "VAC = BAC - EAC, where BAC is Budget at Completion and EAC is Estimate at Completion."
        },
        {
          id: 8,
          question: "What is the purpose of a Lessons Learned Register?",
          options: [
            "To track project costs",
            "To document knowledge gained during the project",
            "To manage project risks",
            "To create the project schedule"
          ],
          correctAnswer: 1,
          explanation: "A Lessons Learned Register documents knowledge gained during the project for future use."
        }
      ]
    },
    'cybersecurity-basics': {
      title: 'Cybersecurity Basics Test',
      duration: 30 * 60,
      questions: [
        {
          id: 1,
          question: "What is the CIA triad in cybersecurity?",
          options: [
            "Confidentiality, Integrity, Availability",
            "Confidentiality, Integrity, Authentication",
            "Confidentiality, Identification, Authorization",
            "Confidentiality, Integrity, Authorization"
          ],
          correctAnswer: 0,
          explanation: "The CIA triad consists of Confidentiality, Integrity, and Availability - the three core principles of information security."
        },
        {
          id: 2,
          question: "What is a firewall?",
          options: [
            "A physical barrier",
            "A network security device",
            "A type of virus",
            "A backup system"
          ],
          correctAnswer: 1,
          explanation: "A firewall is a network security device that monitors and controls incoming and outgoing network traffic."
        },
        {
          id: 3,
          question: "What is encryption?",
          options: [
            "Converting plain text to cipher text",
            "Converting cipher text to plain text",
            "Both A and B",
            "Neither A nor B"
          ],
          correctAnswer: 2,
          explanation: "Encryption is the process of converting plain text to cipher text, and decryption is the reverse process."
        },
        {
          id: 4,
          question: "What is a VPN?",
          options: [
            "Virtual Private Network",
            "Virtual Public Network",
            "Very Private Network",
            "Virtual Personal Network"
          ],
          correctAnswer: 0,
          explanation: "VPN stands for Virtual Private Network, which provides secure communication over public networks."
        },
        {
          id: 5,
          question: "What is phishing?",
          options: [
            "A type of fishing",
            "A social engineering attack",
            "A type of virus",
            "A network protocol"
          ],
          correctAnswer: 1,
          explanation: "Phishing is a social engineering attack where attackers try to trick users into revealing sensitive information."
        },
        {
          id: 6,
          question: "What is two-factor authentication (2FA)?",
          options: [
            "Using two passwords",
            "Using two usernames",
            "Using two different authentication methods",
            "Using two computers"
          ],
          correctAnswer: 2,
          explanation: "Two-factor authentication uses two different authentication methods, typically something you know and something you have."
        },
        {
          id: 7,
          question: "What is a DDoS attack?",
          options: [
            "Distributed Denial of Service",
            "Direct Denial of Service",
            "Data Denial of Service",
            "Digital Denial of Service"
          ],
          correctAnswer: 0,
          explanation: "DDoS stands for Distributed Denial of Service, which floods a target with traffic from multiple sources."
        },
        {
          id: 8,
          question: "What is malware?",
          options: [
            "Malicious software",
            "Malicious hardware",
            "Malicious network",
            "Malicious data"
          ],
          correctAnswer: 0,
          explanation: "Malware is malicious software designed to harm systems or steal information."
        }
      ]
    },
    'scrum-basics': {
      title: 'Scrum Basics Test',
      duration: 25 * 60,
      questions: [
        {
          id: 1,
          question: "What is a Sprint in Scrum?",
          options: [
            "A time-boxed period of one month or less",
            "A project milestone",
            "A team meeting",
            "A documentation phase"
          ],
          correctAnswer: 0,
          explanation: "A Sprint is a time-boxed period of one month or less during which a 'Done' product increment is created."
        },
        {
          id: 2,
          question: "Who is the Product Owner?",
          options: [
            "The team leader",
            "The person responsible for maximizing product value",
            "The Scrum Master",
            "The project manager"
          ],
          correctAnswer: 1,
          explanation: "The Product Owner is responsible for maximizing the value of the product resulting from the Scrum Team's work."
        },
        {
          id: 3,
          question: "What is the Daily Scrum?",
          options: [
            "A daily planning meeting",
            "A 15-minute time-boxed event for the Development Team",
            "A daily review meeting",
            "A daily retrospective"
          ],
          correctAnswer: 1,
          explanation: "The Daily Scrum is a 15-minute time-boxed event for the Development Team to synchronize activities."
        },
        {
          id: 4,
          question: "What is a Sprint Backlog?",
          options: [
            "A list of all project requirements",
            "A set of Product Backlog items selected for the Sprint",
            "A list of completed items",
            "A list of rejected items"
          ],
          correctAnswer: 1,
          explanation: "The Sprint Backlog is the set of Product Backlog items selected for the Sprint, plus a plan for delivering them."
        },
        {
          id: 5,
          question: "What is the purpose of the Sprint Retrospective?",
          options: [
            "To plan the next Sprint",
            "To review the Sprint",
            "To inspect and adapt the process",
            "To assign tasks"
          ],
          correctAnswer: 2,
          explanation: "The Sprint Retrospective is an opportunity for the Scrum Team to inspect itself and create a plan for improvements."
        },
        {
          id: 6,
          question: "What is the Definition of Done?",
          options: [
            "A checklist of tasks",
            "A shared understanding of what it means for work to be complete",
            "A list of requirements",
            "A project timeline"
          ],
          correctAnswer: 1,
          explanation: "The Definition of Done is a shared understanding of what it means for work to be complete."
        },
        {
          id: 7,
          question: "What is the role of the Scrum Master?",
          options: [
            "To manage the team",
            "To ensure Scrum is understood and enacted",
            "To write code",
            "To test the product"
          ],
          correctAnswer: 1,
          explanation: "The Scrum Master is responsible for ensuring Scrum is understood and enacted as defined in the Scrum Guide."
        },
        {
          id: 8,
          question: "What is a User Story?",
          options: [
            "A detailed requirement",
            "A short, simple description of a feature from the user's perspective",
            "A technical specification",
            "A project timeline"
          ],
          correctAnswer: 1,
          explanation: "A User Story is a short, simple description of a feature told from the perspective of the person who desires the new capability."
        }
      ]
    }
  };

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(testData[testId]?.duration || 1800);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());

  const test = testData[testId];

  useEffect(() => {
    if (!test) {
      navigate('/mock-test');
      return;
    }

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
  }, [test, navigate]);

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

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const calculateScore = () => {
    let correct = 0;
    test.questions.forEach(question => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return {
      correct,
      total: test.questions.length,
      percentage: Math.round((correct / test.questions.length) * 100)
    };
  };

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
                const userAnswer = selectedAnswers[question.id];
                const isCorrect = userAnswer === question.correctAnswer;
                
                return (
                  <div key={question.id} className="border rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-semibold text-lg">Question {index + 1}</h3>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {isCorrect ? 'Correct' : 'Incorrect'}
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
                    
                    {!isCorrect && (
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
                onClick={() => handleFlagQuestion(currentQ.id)}
                className={`p-2 rounded ${
                  flaggedQuestions.has(currentQ.id)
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
                  onClick={() => handleAnswerSelect(currentQ.id, index)}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedAnswers[currentQ.id] === index
                      ? 'bg-blue-50 border-blue-500'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                      selectedAnswers[currentQ.id] === index
                        ? 'bg-blue-500 border-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedAnswers[currentQ.id] === index && (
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
                      : selectedAnswers[test.questions[index].id] !== undefined
                      ? 'bg-green-100 text-green-800'
                      : flaggedQuestions.has(test.questions[index].id)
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