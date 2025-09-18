import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar,
  Award,
  BookOpen,
  Target,
  Settings,
  Edit3,
  Save,
  X,
  Camera,
  Star,
  TrendingUp,
  Clock,
  CheckCircle,
  Award as CertificateIcon
} from 'lucide-react';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    location: user?.profile?.location || '',
    education: user?.profile?.education || '',
    careerGoals: user?.profile?.careerGoals || '',
    preferredLanguage: user?.profile?.preferredLanguage || 'English',
    learningSpeed: user?.profile?.learningSpeed || 'moderate',
    socioEconomicBackground: user?.profile?.socioEconomicBackground || 'middle'
  });

  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: user?.name || '',
      email: user?.email || '',
      location: user?.profile?.location || '',
      education: user?.profile?.education || '',
      careerGoals: user?.profile?.careerGoals || '',
      preferredLanguage: user?.profile?.preferredLanguage || 'English',
      learningSpeed: user?.profile?.learningSpeed || 'moderate',
      socioEconomicBackground: user?.profile?.socioEconomicBackground || 'middle'
    });
    setIsEditing(false);
  };

  const achievements = [
    { title: 'Data Analytics Certificate', date: '2024-01-15', type: 'certificate', icon: CertificateIcon },
    { title: 'Python Programming Badge', date: '2024-01-10', type: 'skill', icon: Award },
    { title: '7 Day Learning Streak', date: '2024-01-20', type: 'streak', icon: TrendingUp },
    { title: 'Course Completion', date: '2024-01-05', type: 'course', icon: BookOpen }
  ];

  const stats = [
    { label: 'Courses Completed', value: '3', icon: BookOpen, color: 'text-blue-600' },
    { label: 'Skills Gained', value: user?.profile?.skills?.length || '0', icon: Award, color: 'text-green-600' },
    { label: 'Learning Hours', value: '47', icon: Clock, color: 'text-purple-600' },
    { label: 'Certificates', value: '2', icon: CertificateIcon, color: 'text-orange-600' }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your personal information and preferences</p>
        </div>
        <div className="flex space-x-2">
          <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </button>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {isEditing ? <X className="h-4 w-4 mr-2" /> : <Edit3 className="h-4 w-4 mr-2" />}
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="text-center">
              <div className="relative inline-block">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-gray-200"
                />
                {isEditing && (
                  <button className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                    <Camera className="h-4 w-4" />
                  </button>
                )}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mt-4">{user?.name}</h2>
              <p className="text-gray-600 capitalize">{user?.role}</p>
              <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                {user?.profile?.location || 'Location not set'}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 space-y-3">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    <span className="text-sm font-medium text-gray-700">{stat.label}</span>
                  </div>
                  <span className="font-bold text-gray-900">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{user?.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <p className="text-gray-900">{user?.email}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.location}
                    onChange={(e) => setEditData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="City, State"
                  />
                ) : (
                  <p className="text-gray-900">{user?.profile?.location || 'Not specified'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Education</label>
                {isEditing ? (
                  <select
                    value={editData.education}
                    onChange={(e) => setEditData(prev => ({ ...prev, education: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Education</option>
                    <option value="Below 10th Class">Below 10th Class</option>
                    <option value="10th Class">10th Class</option>
                    <option value="12th Class Science">12th Class Science</option>
                    <option value="12th Class Commerce">12th Class Commerce</option>
                    <option value="12th Class Arts">12th Class Arts</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Post Graduate">Post Graduate</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{user?.profile?.education || 'Not specified'}</p>
                )}
              </div>
            </div>
          </div>

          {/* Career Goals */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Career Goals</h3>
            {isEditing ? (
              <textarea
                value={editData.careerGoals}
                onChange={(e) => setEditData(prev => ({ ...prev, careerGoals: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe your career goals..."
              />
            ) : (
              <p className="text-gray-900">{user?.profile?.careerGoals || 'No career goals specified'}</p>
            )}
          </div>

          {/* Skills */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Skills</h3>
            <div className="flex flex-wrap gap-2">
              {user?.profile?.skills?.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                >
                  {skill}
                </span>
              )) || (
                <p className="text-gray-500">No skills added yet</p>
              )}
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Learning Speed</label>
                {isEditing ? (
                  <select
                    value={editData.learningSpeed}
                    onChange={(e) => setEditData(prev => ({ ...prev, learningSpeed: e.target.value as any }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="slow">Slow - I prefer taking time to learn thoroughly</option>
                    <option value="moderate">Moderate - I learn at a steady pace</option>
                    <option value="fast">Fast - I like to learn quickly and efficiently</option>
                  </select>
                ) : (
                  <p className="text-gray-900 capitalize">{user?.profile?.learningSpeed || 'Not specified'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Language</label>
                {isEditing ? (
                  <select
                    value={editData.preferredLanguage}
                    onChange={(e) => setEditData(prev => ({ ...prev, preferredLanguage: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Tamil">Tamil</option>
                    <option value="Telugu">Telugu</option>
                    <option value="Bengali">Bengali</option>
                    <option value="Marathi">Marathi</option>
                    <option value="Gujarati">Gujarati</option>
                    <option value="Kannada">Kannada</option>
                    <option value="Malayalam">Malayalam</option>
                    <option value="Punjabi">Punjabi</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{user?.profile?.preferredLanguage || 'Not specified'}</p>
                )}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <achievement.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{achievement.title}</p>
                    <p className="text-sm text-gray-500">{achievement.date}</p>
                  </div>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleCancel}
                className="flex items-center px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
