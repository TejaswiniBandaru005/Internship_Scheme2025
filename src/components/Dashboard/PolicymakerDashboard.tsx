import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Award,
  MapPin,
  BookOpen,
  Target,
  AlertTriangle
} from 'lucide-react';

export default function PolicymakerDashboard() {
  const stats = [
    {
      title: 'Total Learners',
      value: '45,723',
      change: '+12% this quarter',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Courses',
      value: '1,247',
      change: '+156 new courses',
      icon: BookOpen,
      color: 'bg-green-500'
    },
    {
      title: 'Completion Rate',
      value: '73%',
      change: '+8% improvement',
      icon: Target,
      color: 'bg-purple-500'
    },
    {
      title: 'Employment Rate',
      value: '68%',
      change: '+5% this year',
      icon: Award,
      color: 'bg-orange-500'
    }
  ];

  const stateData = [
    { state: 'Maharashtra', learners: 8945, completion: 78, employment: 72 },
    { state: 'Karnataka', learners: 6732, completion: 75, employment: 69 },
    { state: 'Tamil Nadu', learners: 5621, completion: 71, employment: 65 },
    { state: 'Gujarat', learners: 4893, completion: 69, employment: 63 },
    { state: 'Uttar Pradesh', learners: 4567, completion: 65, employment: 58 }
  ];

  const skillGaps = [
    { skill: 'Data Science', demand: 95, supply: 32, gap: 63 },
    { skill: 'Cybersecurity', demand: 88, supply: 45, gap: 43 },
    { skill: 'Cloud Computing', demand: 92, supply: 51, gap: 41 },
    { skill: 'Digital Marketing', demand: 85, supply: 48, gap: 37 },
    { skill: 'AI/ML', demand: 94, supply: 59, gap: 35 }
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
          {/* State-wise Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">State-wise Performance</h2>
              <p className="text-gray-600 mt-2">Enrollment and outcomes across states</p>
            </div>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">State</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-900">Learners</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-900">Completion</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-900">Employment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stateData.map((state, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                            {state.state}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-medium">{state.learners.toLocaleString()}</td>
                        <td className="py-3 px-4 text-right">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            state.completion >= 75 ? 'bg-green-100 text-green-800' :
                            state.completion >= 65 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {state.completion}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            state.employment >= 70 ? 'bg-green-100 text-green-800' :
                            state.employment >= 60 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {state.employment}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Market Intelligence */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Skill Demand vs Supply Analysis</h2>
              <p className="text-gray-600 mt-2">Identify critical skill gaps in the market</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {skillGaps.map((skill, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-gray-900">{skill.skill}</h3>
                      <div className="flex items-center text-red-600">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        <span className="text-sm font-medium">{skill.gap}% gap</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Market Demand</p>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-red-500 h-2 rounded-full"
                            style={{ width: `${skill.demand}%` }}
                          ></div>
                        </div>
                        <p className="text-xs font-medium mt-1">{skill.demand}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Current Supply</p>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${skill.supply}%` }}
                          ></div>
                        </div>
                        <p className="text-xs font-medium mt-1">{skill.supply}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Priority Level</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          skill.gap >= 50 ? 'bg-red-100 text-red-800' :
                          skill.gap >= 35 ? 'bg-orange-100 text-orange-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {skill.gap >= 50 ? 'Critical' : skill.gap >= 35 ? 'High' : 'Medium'}
                        </span>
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
          {/* Key Insights */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Key Insights</h3>
            <div className="space-y-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-2" />
                  <span className="font-medium text-green-900 text-sm">Positive Trend</span>
                </div>
                <p className="text-sm text-green-700">
                  Tech sector courses show 92% higher completion rates
                </p>
              </div>
              
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <AlertTriangle className="h-4 w-4 text-orange-600 mr-2" />
                  <span className="font-medium text-orange-900 text-sm">Action Required</span>
                </div>
                <p className="text-sm text-orange-700">
                  Rural areas need more healthcare skill programs
                </p>
              </div>
              
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <BarChart3 className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="font-medium text-blue-900 text-sm">Opportunity</span>
                </div>
                <p className="text-sm text-blue-700">
                  Green energy skills projected to grow 40% next year
                </p>
              </div>
            </div>
          </div>

          {/* NSQF Alignment */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">NSQF Level Distribution</h3>
            <div className="space-y-3">
              {[
                { level: 'Level 6-7', percentage: 35, courses: 287 },
                { level: 'Level 4-5', percentage: 42, courses: 398 },
                { level: 'Level 2-3', percentage: 23, courses: 198 }
              ].map((level, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{level.level}</p>
                    <p className="text-xs text-gray-600">{level.courses} courses</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{level.percentage}%</p>
                    <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${level.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Reports */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Generate Reports</h3>
            <div className="space-y-3">
              {[
                'Quarterly Skills Assessment',
                'State-wise Progress Report',
                'Industry Demand Analysis',
                'NSQF Compliance Report'
              ].map((report, index) => (
                <button
                  key={index}
                  className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors text-sm font-medium text-gray-900"
                >
                  {report}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}