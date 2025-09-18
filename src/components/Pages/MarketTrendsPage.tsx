import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { 
  TrendingUp, 
  TrendingDown,
  BarChart3, 
  PieChart,
  MapPin,
  Users,
  DollarSign,
  Calendar,
  ArrowUp,
  ArrowDown,
  Activity,
  Target,
  Award,
  BookOpen,
  Filter,
  Search
} from 'lucide-react';

export default function MarketTrendsPage() {
  const { user } = useAuth();
  const { skillDemands, courses } = useData();
  const [selectedSector, setSelectedSector] = useState('all');
  const [timeRange, setTimeRange] = useState<'3m' | '6m' | '1y' | '2y'>('1y');

  // Mock market data
  const marketData = {
    totalJobs: 125000,
    jobGrowth: 12.5,
    avgSalary: 450000,
    salaryGrowth: 8.2,
    skillGap: 23,
    emergingSkills: 15
  };

  const sectorData = [
    { name: 'Technology', jobs: 45000, growth: 18.5, avgSalary: 650000, color: 'bg-blue-500' },
    { name: 'Healthcare', jobs: 32000, growth: 15.2, avgSalary: 420000, color: 'bg-green-500' },
    { name: 'Finance', jobs: 28000, growth: 8.7, avgSalary: 580000, color: 'bg-purple-500' },
    { name: 'Manufacturing', jobs: 20000, growth: 5.3, avgSalary: 380000, color: 'bg-orange-500' }
  ];

  const topSkills = [
    { skill: 'Data Analysis', demand: 95, growth: 23, salary: 550000, trend: 'up' },
    { skill: 'Digital Marketing', demand: 88, growth: 18, salary: 420000, trend: 'up' },
    { skill: 'Web Development', demand: 92, growth: 21, salary: 480000, trend: 'up' },
    { skill: 'AI/ML', demand: 78, growth: 45, salary: 750000, trend: 'up' },
    { skill: 'Cybersecurity', demand: 85, growth: 32, salary: 620000, trend: 'up' },
    { skill: 'Cloud Computing', demand: 82, growth: 28, salary: 580000, trend: 'up' }
  ];

  const emergingSkills = [
    { skill: 'Quantum Computing', growth: 120, jobs: 1200, trend: 'up' },
    { skill: 'Blockchain', growth: 85, jobs: 3500, trend: 'up' },
    { skill: 'IoT', growth: 65, jobs: 8900, trend: 'up' },
    { skill: 'AR/VR', growth: 45, jobs: 2100, trend: 'up' },
    { skill: 'Edge Computing', growth: 55, jobs: 1800, trend: 'up' }
  ];

  const locationData = [
    { city: 'Bangalore', jobs: 25000, avgSalary: 520000, growth: 15.2 },
    { city: 'Mumbai', jobs: 22000, avgSalary: 480000, growth: 12.8 },
    { city: 'Delhi NCR', jobs: 20000, avgSalary: 450000, growth: 11.5 },
    { city: 'Hyderabad', jobs: 18000, avgSalary: 420000, growth: 18.3 },
    { city: 'Pune', jobs: 15000, avgSalary: 400000, growth: 14.7 },
    { city: 'Chennai', jobs: 12000, avgSalary: 380000, growth: 9.8 }
  ];

  const salaryRanges = [
    { range: '0-3 LPA', count: 35000, percentage: 28 },
    { range: '3-6 LPA', count: 45000, percentage: 36 },
    { range: '6-10 LPA', count: 25000, percentage: 20 },
    { range: '10+ LPA', count: 20000, percentage: 16 }
  ];

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <ArrowUp className="h-4 w-4 text-green-500" />
    ) : (
      <ArrowDown className="h-4 w-4 text-red-500" />
    );
  };

  const getTrendColor = (growth: number) => {
    if (growth > 20) return 'text-green-600';
    if (growth > 10) return 'text-blue-600';
    if (growth > 0) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Market Intelligence</h1>
          <p className="text-gray-600 mt-1">Real-time insights into job market trends and opportunities</p>
        </div>
        <div className="flex space-x-2">
          {(['3m', '6m', '1y', '2y'] as const).map((range) => (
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
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Jobs</p>
              <p className="text-3xl font-bold text-gray-900">{marketData.totalJobs.toLocaleString()}</p>
              <p className="text-sm text-green-600 flex items-center">
                <ArrowUp className="h-4 w-4 mr-1" />
                +{marketData.jobGrowth}% this year
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Salary</p>
              <p className="text-3xl font-bold text-gray-900">₹{Math.floor(marketData.avgSalary / 1000)}K</p>
              <p className="text-sm text-green-600 flex items-center">
                <ArrowUp className="h-4 w-4 mr-1" />
                +{marketData.salaryGrowth}% growth
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Skill Gap</p>
              <p className="text-3xl font-bold text-gray-900">{marketData.skillGap}%</p>
              <p className="text-sm text-orange-600">Critical shortage</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <Target className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Emerging Skills</p>
              <p className="text-3xl font-bold text-gray-900">{marketData.emergingSkills}</p>
              <p className="text-sm text-purple-600">New opportunities</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Skills Demand */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Skills in Demand</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {topSkills.map((skill, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-600">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{skill.skill}</p>
                    <p className="text-sm text-gray-600">₹{Math.floor(skill.salary / 1000)}K avg salary</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    {getTrendIcon(skill.trend)}
                    <span className={`font-medium ${getTrendColor(skill.growth)}`}>
                      +{skill.growth}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{skill.demand}% demand</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sector Analysis */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sector Analysis</h3>
            <PieChart className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {sectorData.map((sector, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full ${sector.color}`}></div>
                    <span className="font-medium text-gray-900">{sector.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{sector.jobs.toLocaleString()} jobs</p>
                    <p className="text-sm text-gray-600">₹{Math.floor(sector.avgSalary / 1000)}K avg</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${sector.color}`}
                    style={{ width: `${(sector.jobs / 45000) * 100}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Growth: {sector.growth}%</span>
                  <span className="text-gray-600">Jobs: {sector.jobs.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Location Analysis */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Job Markets</h3>
          <MapPin className="h-5 w-5 text-gray-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {locationData.map((location, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{location.city}</h4>
                <span className="text-sm text-gray-500">#{index + 1}</span>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-gray-600">
                  {location.jobs.toLocaleString()} jobs available
                </p>
                <p className="text-sm text-gray-600">
                  ₹{Math.floor(location.avgSalary / 1000)}K average salary
                </p>
                <p className="text-sm text-green-600 flex items-center">
                  <ArrowUp className="h-3 w-3 mr-1" />
                  +{location.growth}% growth
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emerging Skills */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Emerging Skills</h3>
          <TrendingUp className="h-5 w-5 text-gray-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {emergingSkills.map((skill, index) => (
            <div key={index} className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{skill.skill}</h4>
                <div className="flex items-center text-green-600">
                  <ArrowUp className="h-4 w-4 mr-1" />
                  <span className="text-sm font-medium">+{skill.growth}%</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                {skill.jobs.toLocaleString()} jobs available
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                  style={{ width: `${(skill.growth / 120) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Salary Distribution */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Salary Distribution</h3>
          <DollarSign className="h-5 w-5 text-gray-400" />
        </div>
        <div className="space-y-4">
          {salaryRanges.map((range, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">{range.range}</span>
                <span className="text-sm text-gray-600">{range.count.toLocaleString()} jobs ({range.percentage}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full"
                  style={{ width: `${range.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
