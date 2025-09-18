import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { Search, Filter, BookOpen, Star, TrendingUp, Award } from 'lucide-react';
import CourseCard from '../Courses/CourseCard';

export default function CoursesPage() {
  const { courses, getRecommendations } = useData();
  const { user } = useAuth();
  const [filteredCourses, setFilteredCourses] = useState(courses);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedDemand, setSelectedDemand] = useState('all');
  const [showRecommended, setShowRecommended] = useState(false);

  useEffect(() => {
    let filtered = courses;

    // Show recommended courses if toggled
    if (showRecommended && user?.profile) {
      filtered = getRecommendations(user.profile);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
        course.sector.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by sector
    if (selectedSector !== 'all') {
      filtered = filtered.filter(course =>
        course.sector.toLowerCase().includes(selectedSector.toLowerCase())
      );
    }

    // Filter by level
    if (selectedLevel !== 'all') {
      filtered = filtered.filter(course =>
        course.level.toLowerCase() === selectedLevel.toLowerCase()
      );
    }

    // Filter by demand
    if (selectedDemand !== 'all') {
      filtered = filtered.filter(course => course.demand === selectedDemand);
    }

    // Sort by rating and demand
    filtered.sort((a, b) => {
      if (a.demand === 'high' && b.demand !== 'high') return -1;
      if (b.demand === 'high' && a.demand !== 'high') return 1;
      return b.rating - a.rating;
    });

    setFilteredCourses(filtered);
  }, [searchTerm, selectedSector, selectedLevel, selectedDemand, showRecommended, courses, user, getRecommendations]);

  const sectors = [...new Set(courses.map(course => course.sector))];
  const levels = [...new Set(courses.map(course => course.level))];

  const stats = [
    { label: 'Total Courses', value: courses.length, icon: BookOpen },
    { label: 'High Demand', value: courses.filter(c => c.demand === 'high').length, icon: TrendingUp },
    { label: 'Avg Rating', value: (courses.reduce((acc, c) => acc + c.rating, 0) / courses.length).toFixed(1), icon: Star },
    { label: 'Enrolled', value: courses.reduce((acc, c) => acc + c.enrolled, 0).toLocaleString(), icon: Award }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-2">Explore Courses</h1>
        <p className="text-green-100 text-lg">
          Discover NSQF-aligned courses designed for your career success
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="p-3 rounded-lg bg-green-100">
                <stat.icon className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search courses, skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Sector Filter */}
          <select
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Sectors</option>
            {sectors.map(sector => (
              <option key={sector} value={sector}>{sector}</option>
            ))}
          </select>

          {/* Level Filter */}
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Levels</option>
            {levels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>

          {/* Demand Filter */}
          <select
            value={selectedDemand}
            onChange={(e) => setSelectedDemand(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Demand Levels</option>
            <option value="high">High Demand</option>
            <option value="medium">Medium Demand</option>
            <option value="low">Low Demand</option>
          </select>

          {/* Recommended Toggle */}
          <button
            onClick={() => setShowRecommended(!showRecommended)}
            className={`flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors ${
              showRecommended
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Star className="h-4 w-4 mr-2" />
            {showRecommended ? 'Show All' : 'Recommended'}
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {filteredCourses.length} Courses Found
            {showRecommended && ' (Recommended for You)'}
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Sort by:</span>
            <select className="border border-gray-300 rounded px-2 py-1">
              <option>Best Match</option>
              <option>Highest Rated</option>
              <option>Most Popular</option>
              <option>Duration</option>
            </select>
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <BookOpen className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}