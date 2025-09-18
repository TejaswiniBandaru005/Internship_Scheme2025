import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Target, TrendingUp, Clock, Award, ChevronRight, Star, BookOpen } from 'lucide-react';
import CourseCard from '../Courses/CourseCard';

export default function CareerPathPage() {
  const { user } = useAuth();
  const { careerPaths, getCareerPaths, courses } = useData();
  const [selectedPath, setSelectedPath] = useState<any>(null);
  const [personalizedPaths, setPersonalizedPaths] = useState<any[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (user?.profile?.interests) {
      const paths = getCareerPaths(user.profile.interests);
      setPersonalizedPaths(paths);
      if (paths.length > 0) {
        setSelectedPath(paths[0]);
      }
    } else {
      setPersonalizedPaths(careerPaths);
      if (careerPaths.length > 0) {
        setSelectedPath(careerPaths[0]);
      }
    }
  }, [user, careerPaths, getCareerPaths]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressPercentage = () => {
    if (!selectedPath) return 0;
    return Math.round(((currentStep + 1) / selectedPath.courses.length) * 100);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-2">Your Career Journey</h1>
        <p className="text-purple-100 text-lg">
          Personalized learning paths designed to achieve your career goals
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Career Paths List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Available Paths</h2>
          <div className="space-y-3">
            {personalizedPaths.map((path, index) => (
              <button
                key={path.id}
                onClick={() => setSelectedPath(path)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedPath?.id === path.id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{path.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                    {path.difficulty}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{path.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {path.timeline}
                  </span>
                  <span className="flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {path.marketDemand}% demand
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Path Details */}
        <div className="lg:col-span-2 space-y-6">
          {selectedPath ? (
            <>
              {/* Path Overview */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedPath.title}</h2>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(selectedPath.difficulty)}`}>
                      {selectedPath.difficulty}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {selectedPath.marketDemand}% market demand
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">{selectedPath.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="font-medium text-gray-900">{selectedPath.timeline}</p>
                    <p className="text-sm text-gray-600">Duration</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="font-medium text-gray-900">{selectedPath.avgSalary}</p>
                    <p className="text-sm text-gray-600">Expected Salary</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <BookOpen className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <p className="font-medium text-gray-900">{selectedPath.courses.length} Courses</p>
                    <p className="text-sm text-gray-600">Learning Modules</p>
                  </div>
                </div>

                {/* Progress Tracker */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">Your Progress</h3>
                    <span className="text-sm text-gray-600">{getProgressPercentage()}% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${getProgressPercentage()}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between mt-2">
                    {selectedPath.courses.map((_: any, index: number) => (
                      <button
                        key={index}
                        onClick={() => setCurrentStep(index)}
                        className={`w-8 h-8 rounded-full text-xs font-medium transition-colors ${
                          index <= currentStep
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                  Start This Path
                </button>
              </div>

              {/* Course Roadmap */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Roadmap</h3>
                <div className="space-y-4">
                  {selectedPath.courses.map((course: any, index: number) => (
                    <div key={course.id} className="flex items-center p-4 border border-gray-200 rounded-lg">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-4 ${
                        index <= currentStep
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{course.title}</h4>
                        <p className="text-sm text-gray-600">{course.description}</p>
                        <div className="flex items-center mt-2 space-x-4 text-xs text-gray-500">
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {course.duration}
                          </span>
                          <span className="flex items-center">
                            <Star className="h-3 w-3 mr-1" />
                            {course.rating}
                          </span>
                          <span>NSQF Level {course.nsqfLevel}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {index <= currentStep && (
                          <span className="text-green-600 text-sm font-medium">Completed</span>
                        )}
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Course Details */}
              {selectedPath.courses[currentStep] && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Current Focus: {selectedPath.courses[currentStep].title}
                  </h3>
                  <CourseCard course={selectedPath.courses[currentStep]} />
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
              <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Career Path Selected</h3>
              <p className="text-gray-600">Choose a career path from the list to see detailed information</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}