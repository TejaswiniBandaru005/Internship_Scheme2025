import React from 'react';
import { 
  Users, 
  BookOpen, 
  BarChart3, 
  TrendingUp,
  CheckCircle,
  Clock,
  Star,
  MessageSquare,
  Award
} from 'lucide-react';

export default function TrainerDashboard() {
  const stats = [
    {
      title: 'Active Students',
      value: '124',
      change: '+12 this month',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Courses Teaching',
      value: '8',
      change: '+2 new courses',
      icon: BookOpen,
      color: 'bg-green-500'
    },
    {
      title: 'Completion Rate',
      value: '87%',
      change: '+5% this month',
      icon: CheckCircle,
      color: 'bg-purple-500'
    },
    {
      title: 'Avg Rating',
      value: '4.8',
      change: '+0.2 this month',
      icon: Star,
      color: 'bg-yellow-500'
    }
  ];

  const recentStudents = [
    { name: 'Priya Sharma', course: 'Data Analytics', progress: 78, avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
    { name: 'Raj Patel', course: 'Web Development', progress: 45, avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
    { name: 'Anita Singh', course: 'Digital Marketing', progress: 92, avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
    { name: 'Vikram Kumar', course: 'Data Analytics', progress: 34, avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' }
  ];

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
                  <TrendingUp className="h-3 w-3 mr-1" />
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
          {/* Student Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Student Progress</h2>
              <p className="text-gray-600 mt-2">Monitor your students' learning journey</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentStudents.map((student, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <img 
                      src={student.avatar} 
                      alt={student.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div className="flex-1 ml-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900">{student.name}</h3>
                        <span className="text-sm text-gray-600">{student.progress}%</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{student.course}</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${student.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <button className="ml-4 text-blue-600 hover:text-blue-700">
                      <MessageSquare className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Course Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Course Performance</h2>
              <p className="text-gray-600 mt-2">Analytics for your courses</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { 
                    course: 'Data Analytics with Python',
                    students: 45,
                    completion: 78,
                    rating: 4.8,
                    revenue: '₹2,25,000'
                  },
                  { 
                    course: 'Web Development Bootcamp',
                    students: 32,
                    completion: 65,
                    rating: 4.6,
                    revenue: '₹1,92,000'
                  }
                ].map((course, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-3">{course.course}</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Students:</span>
                        <span className="font-medium">{course.students}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Completion:</span>
                        <span className="font-medium">{course.completion}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Rating:</span>
                        <span className="font-medium flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          {course.rating}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Revenue:</span>
                        <span className="font-medium text-green-600">{course.revenue}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {[
                { label: 'Create New Course', icon: BookOpen, color: 'bg-blue-600' },
                { label: 'Message Students', icon: MessageSquare, color: 'bg-green-600' },
                { label: 'View Analytics', icon: BarChart3, color: 'bg-purple-600' },
                { label: 'Generate Reports', icon: Award, color: 'bg-orange-600' }
              ].map((action, index) => (
                <button
                  key={index}
                  className="w-full flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className={`p-2 rounded-lg ${action.color} mr-3`}>
                    <action.icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-medium text-gray-900">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Messages */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Recent Messages</h3>
            <div className="space-y-3">
              {[
                { name: 'Priya Sharma', message: 'Need help with assignment 3', time: '2m ago' },
                { name: 'Raj Patel', message: 'When is the next live session?', time: '1h ago' },
                { name: 'Anita Singh', message: 'Certificate query', time: '3h ago' }
              ].map((msg, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">{msg.name}</span>
                    <span className="text-xs text-gray-500">{msg.time}</span>
                  </div>
                  <p className="text-sm text-gray-600">{msg.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Schedule */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center mb-4">
              <Clock className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="font-bold text-gray-900">Upcoming Sessions</h3>
            </div>
            <div className="space-y-3">
              {[
                { course: 'Data Analytics', time: '2:00 PM', date: 'Today' },
                { course: 'Web Development', time: '4:00 PM', date: 'Tomorrow' },
                { course: 'Digital Marketing', time: '10:00 AM', date: 'Friday' }
              ].map((session, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{session.course}</p>
                    <p className="text-xs text-gray-600">{session.date}</p>
                  </div>
                  <span className="text-sm font-medium text-blue-600">{session.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}