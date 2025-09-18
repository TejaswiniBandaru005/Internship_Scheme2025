import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { X, ChevronLeft, ChevronRight, CheckCircle, Clock, Award, BookOpen, Target } from 'lucide-react';

interface CourseAssessmentProps {
  courseId: string;
  onComplete: (results: AssessmentResults) => void;
  onClose: () => void;
}

interface AssessmentResults {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  recommendations: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  skill: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export default function CourseAssessment({ courseId, onComplete, onClose }: CourseAssessmentProps) {
  const { user } = useAuth();
  const { courses } = useData();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds

  const course = courses.find(c => c.id === courseId);

  // Course-specific questions based on course content
  const getQuestionsForCourse = (courseId: string): Question[] => {
    const questionSets: Record<string, Question[]> = {
      '1': [ // Data Analytics with Python
        {
          id: '1',
          question: 'What is the primary purpose of pandas in Python data analysis?',
          options: [
            'Web development',
            'Data manipulation and analysis',
            'Machine learning only',
            'Database management'
          ],
          correctAnswer: 1,
          explanation: 'Pandas is specifically designed for data manipulation and analysis, providing powerful data structures like DataFrames.',
          skill: 'Python',
          difficulty: 'easy'
        },
        {
          id: '2',
          question: 'Which method is used to read a CSV file in pandas?',
          options: [
            'read_csv()',
            'load_csv()',
            'import_csv()',
            'open_csv()'
          ],
          correctAnswer: 0,
          explanation: 'The read_csv() function is the standard method in pandas for reading CSV files.',
          skill: 'Data Analysis',
          difficulty: 'easy'
        },
        {
          id: '3',
          question: 'What does SQL stand for?',
          options: [
            'Structured Query Language',
            'Simple Query Language',
            'Standard Query Language',
            'System Query Language'
          ],
          correctAnswer: 0,
          explanation: 'SQL stands for Structured Query Language, used for managing relational databases.',
          skill: 'SQL',
          difficulty: 'easy'
        },
        {
          id: '4',
          question: 'Which visualization library is commonly used with pandas for data visualization?',
          options: [
            'Matplotlib',
            'Seaborn',
            'Plotly',
            'All of the above'
          ],
          correctAnswer: 3,
          explanation: 'All three libraries (Matplotlib, Seaborn, and Plotly) are commonly used for data visualization with pandas.',
          skill: 'Data Visualization',
          difficulty: 'medium'
        },
        {
          id: '5',
          question: 'What is the difference between a DataFrame and a Series in pandas?',
          options: [
            'DataFrame is 1D, Series is 2D',
            'DataFrame is 2D, Series is 1D',
            'No difference',
            'DataFrame is for text, Series is for numbers'
          ],
          correctAnswer: 1,
          explanation: 'A DataFrame is a 2D data structure (like a table), while a Series is a 1D data structure (like a column).',
          skill: 'Python',
          difficulty: 'medium'
        }
      ],
      '2': [ // Digital Marketing Specialist
        {
          id: '1',
          question: 'What does SEO stand for?',
          options: [
            'Search Engine Optimization',
            'Social Engine Optimization',
            'Search Engine Organization',
            'Social Engine Organization'
          ],
          correctAnswer: 0,
          explanation: 'SEO stands for Search Engine Optimization, the practice of improving website visibility in search results.',
          skill: 'SEO',
          difficulty: 'easy'
        },
        {
          id: '2',
          question: 'Which metric measures the percentage of people who click on your ad?',
          options: [
            'CPC (Cost Per Click)',
            'CTR (Click-Through Rate)',
            'CPM (Cost Per Mille)',
            'ROI (Return on Investment)'
          ],
          correctAnswer: 1,
          explanation: 'CTR (Click-Through Rate) measures the percentage of people who click on your ad out of those who see it.',
          skill: 'Digital Marketing',
          difficulty: 'easy'
        },
        {
          id: '3',
          question: 'What is the primary goal of content marketing?',
          options: [
            'To sell products directly',
            'To provide value and build trust',
            'To increase website speed',
            'To reduce advertising costs'
          ],
          correctAnswer: 1,
          explanation: 'Content marketing aims to provide valuable content to build trust and establish authority in your industry.',
          skill: 'Content Marketing',
          difficulty: 'medium'
        },
        {
          id: '4',
          question: 'Which social media platform is best for B2B marketing?',
          options: [
            'Instagram',
            'TikTok',
            'LinkedIn',
            'Snapchat'
          ],
          correctAnswer: 2,
          explanation: 'LinkedIn is the most effective platform for B2B marketing due to its professional user base.',
          skill: 'Social Media Marketing',
          difficulty: 'medium'
        },
        {
          id: '5',
          question: 'What does PPC stand for in digital marketing?',
          options: [
            'Pay Per Click',
            'Post Per Campaign',
            'Page Per Conversion',
            'Price Per Customer'
          ],
          correctAnswer: 0,
          explanation: 'PPC stands for Pay Per Click, a model where advertisers pay each time their ad is clicked.',
          skill: 'PPC Advertising',
          difficulty: 'easy'
        }
      ],
      '4': [ // Web Development Bootcamp
        {
          id: '1',
          question: 'What does HTML stand for?',
          options: [
            'HyperText Markup Language',
            'High Tech Modern Language',
            'Home Tool Markup Language',
            'Hyperlink and Text Markup Language'
          ],
          correctAnswer: 0,
          explanation: 'HTML stands for HyperText Markup Language, the standard markup language for creating web pages.',
          skill: 'HTML',
          difficulty: 'easy'
        },
        {
          id: '2',
          question: 'Which CSS property is used to change the text color?',
          options: [
            'text-color',
            'color',
            'font-color',
            'text-style'
          ],
          correctAnswer: 1,
          explanation: 'The "color" property is used to set the color of text in CSS.',
          skill: 'CSS',
          difficulty: 'easy'
        },
        {
          id: '3',
          question: 'What is the purpose of JavaScript in web development?',
          options: [
            'Styling web pages',
            'Creating web page structure',
            'Adding interactivity and functionality',
            'Managing databases'
          ],
          correctAnswer: 2,
          explanation: 'JavaScript is used to add interactivity and dynamic functionality to web pages.',
          skill: 'JavaScript',
          difficulty: 'easy'
        },
        {
          id: '4',
          question: 'Which method is used to add an element to the end of an array in JavaScript?',
          options: [
            'push()',
            'add()',
            'append()',
            'insert()'
          ],
          correctAnswer: 0,
          explanation: 'The push() method adds one or more elements to the end of an array.',
          skill: 'JavaScript',
          difficulty: 'medium'
        },
        {
          id: '5',
          question: 'What is React primarily used for?',
          options: [
            'Backend development',
            'Database management',
            'Building user interfaces',
            'Server configuration'
          ],
          correctAnswer: 2,
          explanation: 'React is a JavaScript library primarily used for building user interfaces, especially single-page applications.',
          skill: 'React',
          difficulty: 'medium'
        }
      ]
    };

    return questionSets[courseId] || [];
  };

  const questions = getQuestionsForCourse(courseId);
  const totalQuestions = questions.length;

  // Timer effect
  React.useEffect(() => {
    if (timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleSubmit();
    }
  }, [timeLeft, showResults]);

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    const correctAnswers = answers.filter((answer, index) => 
      answer === questions[index]?.correctAnswer
    ).length;
    
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    
    let skillLevel: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
    if (score >= 80) skillLevel = 'advanced';
    else if (score >= 60) skillLevel = 'intermediate';

    const recommendations = generateRecommendations(score, questions, answers);
    
    setShowResults(true);
    onComplete({
      score,
      totalQuestions,
      correctAnswers,
      recommendations,
      skillLevel
    });
  };

  const generateRecommendations = (score: number, questions: Question[], answers: number[]): string[] => {
    const recommendations: string[] = [];
    
    if (score < 60) {
      recommendations.push('Consider taking the beginner course first');
      recommendations.push('Focus on fundamental concepts before advanced topics');
    } else if (score < 80) {
      recommendations.push('Good foundation! Review the missed concepts');
      recommendations.push('Practice with hands-on projects');
    } else {
      recommendations.push('Excellent! You\'re ready for advanced topics');
      recommendations.push('Consider taking on real-world projects');
    }

    // Skill-specific recommendations
    const missedSkills = questions
      .filter((q, index) => answers[index] !== q.correctAnswer)
      .map(q => q.skill);
    
    const uniqueMissedSkills = [...new Set(missedSkills)];
    uniqueMissedSkills.forEach(skill => {
      recommendations.push(`Focus on improving your ${skill} skills`);
    });

    return recommendations;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults) {
    const correctAnswers = answers.filter((answer, index) => 
      answer === questions[index]?.correctAnswer
    ).length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const results = {
      score,
      totalQuestions,
      correctAnswers,
      recommendations: generateRecommendations(score, questions, answers),
      skillLevel: score >= 80 ? 'advanced' : score >= 60 ? 'intermediate' : 'beginner'
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Assessment Complete!</h2>
              <p className="text-gray-600">Here are your results for {course?.title}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{results.score}%</div>
                <div className="text-sm text-gray-600">Overall Score</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{results.correctAnswers}/{results.totalQuestions}</div>
                <div className="text-sm text-gray-600">Correct Answers</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 capitalize">{results.skillLevel}</div>
                <div className="text-sm text-gray-600">Skill Level</div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommendations</h3>
              <ul className="space-y-2">
                {results.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowResults(false);
                  setCurrentQuestion(0);
                  setAnswers([]);
                  setTimeLeft(1800);
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Retake Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
          <div className="text-center">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">No Assessment Available</h2>
            <p className="text-gray-600 mb-4">This course doesn't have an assessment yet.</p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Course Assessment</h2>
            <p className="text-gray-600 mt-1">{course?.title}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>{formatTime(timeLeft)}</span>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Question {currentQuestion + 1} of {totalQuestions}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                {currentQ.difficulty.toUpperCase()}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full">
                {currentQ.skill}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">{currentQ.question}</h3>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  answers[currentQuestion] === index
                    ? 'border-blue-500 bg-blue-50 text-blue-900'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                    answers[currentQuestion] === index
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {answers[currentQuestion] === index && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="flex items-center px-4 py-2 text-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed hover:text-gray-800 transition-colors"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </button>

          <div className="flex space-x-2">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === currentQuestion
                    ? 'bg-blue-600'
                    : answers[index] !== undefined
                    ? 'bg-green-500'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={answers[currentQuestion] === undefined}
            className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {currentQuestion === totalQuestions - 1 ? (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Submit Assessment
              </>
            ) : (
              <>
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}



