import React, { useEffect, useState } from 'react';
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
  ArrowUp
} from 'lucide-react';
import SkillAssessment from '../Skills/SkillAssessment';
import CourseCard from '../Courses/CourseCard';

export default function LearnerDashboard() {
  const { user } = useAuth();
  const { courses, getRecommendations, getSkillTrends, loading } = useData();
  const [recommendations, setRecommendations] = useState([]);
  const [showAssessment, setShowAssessment] = useState(false);
  const [skillTrends, setSkillTrends] = useState([]);

  useEffect(() => {
    if (user?.profile) {
      const recs = getRecommendations(user.profile);
      setRecommendations(recs);
      setSkillTrends(getSkillTrends());
    } else if (courses.length > 0) {
      // Show some default recommendations even without profile
      setRecommendations(courses.slice(0, 4));
      setSkillTrends(getSkillTrends());
    }
  }, [user, courses, getRecommendations, getSkillTrends]);

  const stats = [
    {
      title: 'Courses Enrolled',
      value: '3',
      change: '+2 this month',
      icon: BookOpen,
      color: 'bg-blue-500'
    },
    {
      title: 'Skills Gained',
      value: user?.profile?.skills?.length || '0',
      change: '+5 this month',
      icon: Award,
      color: 'bg-green-500'
    },
    {
      title: 'Learning Hours',
      value: '47',
      change: '+12 this week',
      icon: Clock,
      color: 'bg-purple-500'
    },
    {
      title: 'Career Match',
      value: '89%',
      change: '+5% improved',
      icon: Target,
      color: 'bg-orange-500'
    }
  ];

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user?.profile) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
          <Target className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Complete Your Profile</h2>
          <p className="text-gray-600 mb-6">
            To get personalized course recommendations, we need to understand your background and goals.
          </p>
          <button
            onClick={() => setShowAssessment(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Start Skill Assessment
          </button>
        </div>
        {showAssessment && (
          <SkillAssessment onComplete={() => setShowAssessment(false)} />
        )}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <ArrowUp className="h-3 w-3 mr-1" />
                  {stat.change}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recommended Courses */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Recommended for You</h2>
                <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </button>
              </div>
              <p className="text-gray-600 mt-2">AI-powered recommendations based on your profile</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendations.slice(0, 4).map((course: any) => (
                  <CourseCard key={course.id} course={course} compact />
                ))}
              </div>
            </div>
          </div>

          {/* Current Learning */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
              <p className="text-gray-600 mt-2">Pick up where you left off</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {[
                  { title: 'Data Analytics with Python', progress: 65, nextLesson: 'Machine Learning Basics' },
                  { title: 'Digital Marketing Specialist', progress: 32, nextLesson: 'SEO Fundamentals' },
                  { title: 'Web Development Bootcamp', progress: 18, nextLesson: 'React Components' }
                ].map((course, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">Next: {course.nextLesson}</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{course.progress}% complete</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                      <Play className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Career Path Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center mb-4">
              <Target className="h-6 w-6 text-blue-600 mr-2" />
              <h3 className="font-bold text-gray-900">Career Path Progress</h3>
            </div>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Data Scientist Path</span>
                <span className="text-sm text-gray-600">3/8 courses</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-gradient-to-r from-blue-500 to-teal-500 h-3 rounded-full" style={{ width: '37.5%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-2">38% complete</p>
            </div>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              View Full Path
            </button>
          </div>

          {/* Trending Skills */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-6 w-6 text-green-600 mr-2" />
              <h3 className="font-bold text-gray-900">Trending Skills</h3>
            </div>
            <div className="space-y-3">
              {skillTrends.slice(0, 5).map((skill: any, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{skill.skill}</p>
                    <p className="text-xs text-gray-600">{skill.sector}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-green-600">+{skill.growth}%</p>
                    <p className="text-xs text-gray-500">{skill.demand}% demand</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center mb-4">
              <Award className="h-6 w-6 text-yellow-500 mr-2" />
              <h3 className="font-bold text-gray-900">Recent Achievements</h3>
            </div>
            <div className="space-y-3">
              {[
                { title: 'First Course Completed', icon: CheckCircle, color: 'text-green-500' },
                { title: 'Skill Assessment Pro', icon: Star, color: 'text-yellow-500' },
                { title: '7-Day Learning Streak', icon: TrendingUp, color: 'text-blue-500' }
              ].map((achievement, index) => (
                <div key={index} className="flex items-center">
                  <achievement.icon className={`h-5 w-5 ${achievement.color} mr-3`} />
                  <span className="text-sm font-medium text-gray-900">{achievement.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skill Assessment Modal */}
      {showAssessment && (
        <SkillAssessment onComplete={() => setShowAssessment(false)} />
      )}
    </div>
  );
}