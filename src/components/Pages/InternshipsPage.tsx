import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Search, Filter, MapPin, Clock, TrendingUp, Star, Award } from 'lucide-react';
import InternshipCard, { Internship } from '../Internships/InternshipCard';

export default function InternshipsPage() {
  const { user } = useAuth();
  const [internships, setInternships] = useState<Internship[]>([]);
  const [filteredInternships, setFilteredInternships] = useState<Internship[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'pm-scheme' | 'regular'>('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock internship data
    const mockInternships: Internship[] = [
      {
        id: '1',
        title: 'Data Analytics Intern',
        company: 'Tata Consultancy Services',
        location: 'Bangalore, Karnataka',
        duration: '6 months',
        stipend: '₹15,000/month',
        type: 'pm-scheme',
        skills: ['Python', 'SQL', 'Excel', 'Tableau', 'Statistics'],
        description: 'Work on real-world data analytics projects, learn advanced analytics techniques, and contribute to business intelligence solutions.',
        requirements: ['Basic Python knowledge', 'Statistics background', 'Excel proficiency'],
        matchScore: 92,
        applicants: 234,
        deadline: '15 Feb 2024',
        logo: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        rating: 4.8,
        category: 'Technology',
        isRemote: false,
        benefits: ['Certificate', 'Mentorship', 'Job Opportunity']
      },
      {
        id: '2',
        title: 'Digital Marketing Intern',
        company: 'Wipro Limited',
        location: 'Pune, Maharashtra',
        duration: '4 months',
        stipend: '₹12,000/month',
        type: 'pm-scheme',
        skills: ['SEO', 'Google Ads', 'Social Media', 'Content Marketing', 'Analytics'],
        description: 'Join our digital marketing team to create campaigns, analyze performance, and drive online engagement for enterprise clients.',
        requirements: ['Basic marketing knowledge', 'Social media familiarity', 'Communication skills'],
        matchScore: 87,
        applicants: 189,
        deadline: '20 Feb 2024',
        logo: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        rating: 4.6,
        category: 'Marketing',
        isRemote: true,
        benefits: ['Google Certification', 'Portfolio Building', 'Networking']
      },
      {
        id: '3',
        title: 'Web Development Intern',
        company: 'Infosys Limited',
        location: 'Chennai, Tamil Nadu',
        duration: '5 months',
        stipend: '₹14,000/month',
        type: 'pm-scheme',
        skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
        description: 'Develop modern web applications using cutting-edge technologies and work with experienced developers on client projects.',
        requirements: ['HTML/CSS knowledge', 'JavaScript basics', 'Problem-solving skills'],
        matchScore: 85,
        applicants: 312,
        deadline: '25 Feb 2024',
        logo: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        rating: 4.7,
        category: 'Technology',
        isRemote: false,
        benefits: ['Industry Certification', 'Live Projects', 'Career Guidance']
      },
      {
        id: '4',
        title: 'Financial Analyst Intern',
        company: 'HDFC Bank',
        location: 'Mumbai, Maharashtra',
        duration: '6 months',
        stipend: '₹18,000/month',
        type: 'regular',
        skills: ['Financial Modeling', 'Excel', 'PowerBI', 'Risk Analysis', 'Banking'],
        description: 'Support financial analysis, risk assessment, and reporting activities in one of India\'s leading banks.',
        requirements: ['Finance background', 'Excel proficiency', 'Analytical thinking'],
        matchScore: 78,
        applicants: 156,
        deadline: '28 Feb 2024',
        logo: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        rating: 4.5,
        category: 'Finance',
        isRemote: false,
        benefits: ['Banking Certification', 'Financial Training', 'Job Opportunity']
      },
      {
        id: '5',
        title: 'Healthcare Support Intern',
        company: 'Apollo Hospitals',
        location: 'Hyderabad, Telangana',
        duration: '3 months',
        stipend: '₹10,000/month',
        type: 'pm-scheme',
        skills: ['Patient Care', 'Medical Records', 'Healthcare IT', 'Communication'],
        description: 'Support healthcare operations, patient care coordination, and healthcare technology implementation.',
        requirements: ['Healthcare interest', 'Communication skills', 'Empathy'],
        matchScore: 72,
        applicants: 98,
        deadline: '10 Mar 2024',
        logo: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        rating: 4.4,
        category: 'Healthcare',
        isRemote: false,
        benefits: ['Healthcare Training', 'Patient Interaction', 'Medical Knowledge']
      },
      {
        id: '6',
        title: 'Renewable Energy Intern',
        company: 'Adani Green Energy',
        location: 'Ahmedabad, Gujarat',
        duration: '4 months',
        stipend: '₹13,000/month',
        type: 'regular',
        skills: ['Solar Technology', 'Project Management', 'Sustainability', 'Engineering'],
        description: 'Work on renewable energy projects, sustainability initiatives, and green technology implementation.',
        requirements: ['Engineering background', 'Environmental interest', 'Technical aptitude'],
        matchScore: 68,
        applicants: 145,
        deadline: '05 Mar 2024',
        logo: 'https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        rating: 4.3,
        category: 'Energy',
        isRemote: false,
        benefits: ['Green Technology Training', 'Sustainability Projects', 'Industry Exposure']
      }
    ];

    setInternships(mockInternships);
    setFilteredInternships(mockInternships);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = internships;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(internship =>
        internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        internship.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(internship => internship.type === selectedType);
    }

    // Filter by location
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(internship =>
        internship.location.toLowerCase().includes(selectedLocation.toLowerCase())
      );
    }

    // Sort by match score
    filtered.sort((a, b) => b.matchScore - a.matchScore);

    setFilteredInternships(filtered);
  }, [searchTerm, selectedType, selectedLocation, internships]);

  const handleApply = (internship: Internship) => {
    alert(`Applied for ${internship.title} at ${internship.company}!\n\nNext steps:\n1. Complete application form\n2. Upload documents\n3. Wait for company response`);
  };

  const stats = [
    { label: 'Total Internships', value: internships.length, icon: Award },
    { label: 'PM Scheme', value: internships.filter(i => i.type === 'pm-scheme').length, icon: Star },
    { label: 'Avg Match Score', value: `${Math.round(internships.reduce((acc, i) => acc + i.matchScore, 0) / internships.length)}%`, icon: TrendingUp },
    { label: 'Active Applications', value: '3', icon: Clock }
  ];

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-2">Find Your Perfect Internship</h1>
        <p className="text-blue-100 text-lg">
          Discover PM Scheme and regular internships tailored to your skills and career goals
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
              <div className="p-3 rounded-lg bg-blue-100">
                <stat.icon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search internships, companies, skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="pm-scheme">PM Scheme Only</option>
            <option value="regular">Regular Only</option>
          </select>

          {/* Location Filter */}
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Locations</option>
            <option value="bangalore">Bangalore</option>
            <option value="mumbai">Mumbai</option>
            <option value="pune">Pune</option>
            <option value="chennai">Chennai</option>
            <option value="hyderabad">Hyderabad</option>
            <option value="delhi">Delhi</option>
          </select>

          {/* Advanced Filters */}
          <button className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {filteredInternships.length} Internships Found
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Sort by:</span>
            <select className="border border-gray-300 rounded px-2 py-1">
              <option>Best Match</option>
              <option>Newest</option>
              <option>Highest Stipend</option>
              <option>Deadline</option>
            </select>
          </div>
        </div>

        {filteredInternships.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No internships found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredInternships.map((internship) => (
              <InternshipCard
                key={internship.id}
                internship={internship}
                onApply={handleApply}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}