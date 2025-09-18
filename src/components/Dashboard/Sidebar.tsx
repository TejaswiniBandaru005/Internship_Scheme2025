import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  BookOpen, 
  Target, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  User,
  TrendingUp,
  Award,
  MessageSquare,
  FileText,
  X
} from 'lucide-react';


interface MenuItem {
  icon: React.ComponentType<any>;
  label: string;
  id: string;
}

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const menuItems: Record<string, MenuItem[]> = {
  learner: [
    { icon: Home, label: 'Dashboard', id: 'dashboard' },
    { icon: Target, label: 'Career Path', id: 'career' },
    { icon: BookOpen, label: 'Courses', id: 'courses' },
    { icon: Users, label: 'Internships', id: 'internships' },
    { icon: Award, label: 'Assessments', id: 'assessments' },
    { icon: BarChart3, label: 'Progress', id: 'progress' },
    { icon: TrendingUp, label: 'Market Trends', id: 'trends' },
    { icon: User, label: 'Profile', id: 'profile' },
  ],
  trainer: [
    { icon: Home, label: 'Dashboard', id: 'dashboard' },
    { icon: Users, label: 'My Students', id: 'students' },
    { icon: BookOpen, label: 'Course Management', id: 'courses' },
    { icon: Target, label: 'Career Guidance', id: 'career' },
    { icon: BarChart3, label: 'Analytics', id: 'analytics' },
    { icon: MessageSquare, label: 'Messages', id: 'messages' },
    { icon: FileText, label: 'Reports', id: 'reports' },
  ],
  policymaker: [
    { icon: Home, label: 'Dashboard', id: 'dashboard' },
    { icon: BarChart3, label: 'System Analytics', id: 'analytics' },
    { icon: TrendingUp, label: 'Market Intelligence', id: 'market' },
    { icon: BookOpen, label: 'Course Catalog', id: 'courses' },
    { icon: Users, label: 'User Insights', id: 'users' },
    { icon: FileText, label: 'Reports', id: 'reports' },
    { icon: Award, label: 'NSQF Alignment', id: 'nsqf' },
  ]
};

export default function Sidebar({ open, setOpen, currentPage, setCurrentPage }: SidebarProps) {
  const { user, logout } = useAuth();
  
  const items = user?.role ? menuItems[user.role] : menuItems.learner;

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity lg:hidden z-20"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">SkillPath AI</h2>
                <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="lg:hidden text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-2">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors group ${
                  currentPage === item.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                <item.icon className={`h-5 w-5 mr-3 transition-colors ${
                  currentPage === item.id
                    ? 'text-blue-600'
                    : 'text-gray-400 group-hover:text-blue-600'
                }`} />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center mb-4">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
            </div>
            
            <div className="space-y-1">
              <button className="w-full flex items-center px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <Settings className="h-4 w-4 mr-3" />
                Settings
              </button>
              <button
                onClick={logout}
                className="w-full flex items-center px-3 py-2 text-sm text-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-3" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}