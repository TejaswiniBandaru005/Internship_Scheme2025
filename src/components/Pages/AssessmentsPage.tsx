import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { 
  BookOpen, 
  Clock, 
  Award, 
  Target,
  TrendingUp,
  CheckCircle,
  Play,
  Star,
  Filter,
  Search,
  BarChart3
} from 'lucide-react';
import CourseAssessment from '../Skills/CourseAssessment';

export default function AssessmentsPage() {
  const { user } = useAuth();
  const { courses } = useData();
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');

  // Mock assessment history
  const assessmentHistory = [
    {
      id: '1',
      courseId: '1',
      courseName: 'Data Analytics with Python',
      score: 85,
      date: '2024-01-15',
      status: 'completed',
      skillLevel: 'intermediate'
    },
    {
      id: '2',
      courseId: '2',
      courseName: 'Digital Marketing Specialist',
      score: 92,
      date: '2024-01-10',
      status: 'completed',
      skillLevel: 'advanced'
    },
    {
      id: '3',
      courseId: '4',
      courseName: 'Web Development Bootcamp',
      score: 78,
      date: '2024-01-05',
      status: 'completed',
      skillLevel: 'intermediate'
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel === 'all' || 
      (filterLevel === 'beginner' && course.level === 'Beginner') ||
      (filterLevel === 'intermediate' && course.level === 'Intermediate') ||
      (filterLevel === 'advanced' && course.level === 'Advanced');
    
    return matchesSearch && matchesLevel;
  });

  const handleAssessmentComplete = (courseId: string, results: any) => {
    console.log('Assessment completed for course:', courseId, results);
    setSelectedCourse(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-blue-100 text-blue-800';
      case 'advanced': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Skill Assessments</h1>
          <p className="text-gray-600 mt-1">Test your knowledge and track your progress</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search assessments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
            />
          </div>
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Assessments</p>
              <p className="text-3xl font-bold text-gray-900">{assessmentHistory.length}</p>
              <p className="text-sm text-green-600">+2 this month</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-3xl font-bold text-gray-900">85%</p>
              <p className="text-sm text-blue-600">+5% improved</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Award className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Certificates</p>
              <p className="text-3xl font-bold text-gray-900">2</p>
              <p className="text-sm text-purple-600">Earned</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <CheckCircle className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Skill Level</p>
              <p className="text-3xl font-bold text-gray-900">Advanced</p>
              <p className="text-sm text-orange-600">Keep learning!</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Assessments */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Available Assessments</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {filteredCourses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{course.title}</h4>
                    <p className="text-sm text-gray-600">{course.level} • {course.duration}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSkillLevelColor(course.level.toLowerCase())}`}>
                        {course.level}
                      </span>
                      <span className="text-xs text-gray-500">{course.skills.length} skills</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCourse(course.id)}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Assessment
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment History */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Results</h3>
            <Award className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {assessmentHistory.map((assessment) => (
              <div key={assessment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{assessment.courseName}</h4>
                    <p className="text-sm text-gray-600">{assessment.date}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSkillLevelColor(assessment.skillLevel)}`}>
                      {assessment.skillLevel}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(assessment.score)}`}>
                    {assessment.score}%
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Completed</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skill Progress */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Skill Development Progress</h3>
          <Target className="h-5 w-5 text-gray-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {['Python', 'Data Analysis', 'Digital Marketing', 'Web Development', 'SQL', 'Excel'].map((skill, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{skill}</h4>
                <span className="text-sm text-gray-500">{Math.floor(Math.random() * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.floor(Math.random() * 100)}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-500">Last assessed: 2 days ago</span>
                <button className="text-xs text-blue-600 hover:text-blue-700">Retake</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Course Assessment Modal */}
      {selectedCourse && (
        <CourseAssessment
          courseId={selectedCourse}
          onComplete={(results) => handleAssessmentComplete(selectedCourse, results)}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </div>
  );
}



