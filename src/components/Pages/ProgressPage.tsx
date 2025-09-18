import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { 
  TrendingUp, 
  Target, 
  BookOpen, 
  Award,
  Star,
  Clock,
  Users,
  ChevronRight,
  Play,
  CheckCircle,
  ArrowUp,
  Calendar,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';

export default function ProgressPage() {
  const { user } = useAuth();
  const { courses } = useData();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Mock progress data
  const progressData = {
    totalCourses: 8,
    completedCourses: 3,
    inProgressCourses: 2,
    totalHours: 47,
    thisWeekHours: 12,
    streak: 7,
    certificates: 2,
    skillsGained: 15,
    careerMatch: 89
  };

  const recentActivities = [
    {
      id: 1,
      type: 'course_completed',
      title: 'Completed Data Analytics with Python',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'skill_earned',
      title: 'Earned Python Programming Skill',
      time: '1 day ago',
      icon: Award,
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'course_started',
      title: 'Started Digital Marketing Specialist',
      time: '3 days ago',
      icon: Play,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'certificate',
      title: 'Received NSDC Data Analyst Certificate',
      time: '1 week ago',
      icon: Award,
      color: 'text-yellow-600'
    }
  ];

  const skillProgress = [
    { skill: 'Python', progress: 85, level: 'Advanced' },
    { skill: 'Data Analysis', progress: 70, level: 'Intermediate' },
    { skill: 'SQL', progress: 60, level: 'Intermediate' },
    { skill: 'Excel', progress: 90, level: 'Expert' },
    { skill: 'Tableau', progress: 45, level: 'Beginner' }
  ];

  const weeklyData = [
    { day: 'Mon', hours: 2 },
    { day: 'Tue', hours: 3 },
    { day: 'Wed', hours: 1 },
    { day: 'Thu', hours: 4 },
    { day: 'Fri', hours: 2 },
    { day: 'Sat', hours: 0 },
    { day: 'Sun', hours: 0 }
  ];

  const maxHours = Math.max(...weeklyData.map(d => d.hours));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Learning Progress</h1>
          <p className="text-gray-600 mt-1">Track your learning journey and achievements</p>
        </div>
        <div className="flex space-x-2">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Calendar className="h-4 w-4 mr-2" />
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Courses Completed</p>
              <p className="text-3xl font-bold text-gray-900">{progressData.completedCourses}</p>
              <p className="text-sm text-green-600">+2 this month</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Learning Hours</p>
              <p className="text-3xl font-bold text-gray-900">{progressData.totalHours}</p>
              <p className="text-sm text-blue-600">+{progressData.thisWeekHours} this week</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Current Streak</p>
              <p className="text-3xl font-bold text-gray-900">{progressData.streak} days</p>
              <p className="text-sm text-orange-600">Keep it up!</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <Activity className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Career Match</p>
              <p className="text-3xl font-bold text-gray-900">{progressData.careerMatch}%</p>
              <p className="text-sm text-purple-600">+5% improved</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Learning Activity Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Weekly Learning Activity</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {weeklyData.map((day, index) => (
              <div key={day.day} className="flex items-center space-x-4">
                <div className="w-8 text-sm font-medium text-gray-600">{day.day}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(day.hours / maxHours) * 100}%` }}
                  ></div>
                </div>
                <div className="w-8 text-sm text-gray-600">{day.hours}h</div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Progress */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Skill Development</h3>
            <PieChart className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {skillProgress.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{skill.skill}</span>
                  <span className="text-sm text-gray-500">{skill.level}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${skill.progress}%` }}
                  ></div>
                </div>
                <div className="text-right text-sm text-gray-600">{skill.progress}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
          <Calendar className="h-5 w-5 text-gray-400" />
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className={`p-2 rounded-full ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                <activity.icon className={`h-5 w-5 ${activity.color}`} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Course Progress */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Course Progress</h3>
          <BookOpen className="h-5 w-5 text-gray-400" />
        </div>
        <div className="space-y-4">
          {courses.slice(0, 3).map((course, index) => (
            <div key={course.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
              <img
                src={course.image}
                alt={course.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{course.title}</h4>
                <p className="text-sm text-gray-600">{course.duration}</p>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.random() * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {Math.floor(Math.random() * 100)}% Complete
                </p>
                <button className="flex items-center mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium">
                  <Play className="h-4 w-4 mr-1" />
                  Continue
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
