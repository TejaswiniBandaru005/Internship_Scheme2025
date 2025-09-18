import React, { useState } from 'react';
import { Clock, Users, Star, TrendingUp, Award, BookOpen, Play, CheckCircle } from 'lucide-react';
import type { Course } from '../../contexts/DataContext';
import CourseAssessment from '../Skills/CourseAssessment';

interface CourseCardProps {
  course: Course;
  compact?: boolean;
}

export default function CourseCard({ course, compact = false }: CourseCardProps) {
  const [showAssessment, setShowAssessment] = useState(false);

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'high':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAssessmentComplete = (results: any) => {
    console.log('Assessment results:', results);
    setShowAssessment(false);
  };

  if (compact) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <img
            src={course.image}
            alt={course.title}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDemandColor(course.demand)}`}>
            {course.demand} demand
          </span>
        </div>
        
        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
        
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <Clock className="h-4 w-4 mr-1" />
          <span>{course.duration}</span>
          <span className="mx-2">•</span>
          <span>NSQF {course.nsqfLevel}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-600">
            <Star className="h-4 w-4 text-yellow-400 mr-1" />
            <span>{course.rating}</span>
            <span className="mx-1">({course.enrolled.toLocaleString()})</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowAssessment(true)}
              className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full hover:bg-blue-200 transition-colors flex items-center"
            >
              <BookOpen className="h-3 w-3 mr-1" />
              Assess
            </button>
            <span className="text-sm font-medium text-green-600">{course.salary}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="relative">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDemandColor(course.demand)}`}>
            <TrendingUp className="h-3 w-3 inline mr-1" />
            {course.demand} demand
          </span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
            NSQF Level {course.nsqfLevel}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-blue-600 font-medium">{course.sector}</span>
          <span className="text-sm text-gray-500">{course.level}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {course.skills.slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {skill}
            </span>
          ))}
          {course.skills.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
              +{course.skills.length - 3} more
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            <span>{course.enrolled.toLocaleString()} enrolled</span>
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-2 text-yellow-400" />
            <span>{course.rating} rating</span>
          </div>
          <div className="flex items-center">
            <Award className="h-4 w-4 mr-2" />
            <span>{course.placement}% placement</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-sm text-gray-600">Expected Salary</p>
            <p className="font-bold text-green-600">{course.salary}</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowAssessment(true)}
              className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Take Assessment
            </button>
            <button className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              <Play className="h-4 w-4 mr-2" />
              Enroll Now
            </button>
          </div>
        </div>
      </div>
      
      {/* Assessment Modal */}
      {showAssessment && (
        <CourseAssessment
          courseId={course.id}
          onComplete={handleAssessmentComplete}
          onClose={() => setShowAssessment(false)}
        />
      )}
    </div>
  );
}