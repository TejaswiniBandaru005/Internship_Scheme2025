import React from 'react';
import { MapPin, Clock, DollarSign, Users, Star, TrendingUp, Award, Building } from 'lucide-react';

export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  stipend: string;
  type: 'pm-scheme' | 'regular';
  skills: string[];
  description: string;
  requirements: string[];
  matchScore: number;
  applicants: number;
  deadline: string;
  logo: string;
  rating: number;
  category: string;
  isRemote: boolean;
  benefits: string[];
}

interface InternshipCardProps {
  internship: Internship;
  compact?: boolean;
  onApply?: (internship: Internship) => void;
}

export default function InternshipCard({ internship, compact = false, onApply }: InternshipCardProps) {
  const getTypeColor = (type: string) => {
    return type === 'pm-scheme' 
      ? 'bg-orange-100 text-orange-800 border-orange-200' 
      : 'bg-blue-100 text-blue-800 border-blue-200';
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 75) return 'text-blue-600 bg-blue-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  if (compact) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            <img
              src={internship.logo}
              alt={internship.company}
              className="w-12 h-12 rounded-lg object-cover mr-3"
            />
            <div>
              <h3 className="font-medium text-gray-900 line-clamp-1">{internship.title}</h3>
              <p className="text-sm text-gray-600">{internship.company}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(internship.type)}`}>
              {internship.type === 'pm-scheme' ? 'PM Scheme' : 'Regular'}
            </span>
            <div className={`mt-1 px-2 py-1 rounded-full text-xs font-medium ${getMatchScoreColor(internship.matchScore)}`}>
              {internship.matchScore}% match
            </div>
          </div>
        </div>
        
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{internship.location}</span>
          <span className="mx-2">•</span>
          <Clock className="h-4 w-4 mr-1" />
          <span>{internship.duration}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-green-600">{internship.stipend}</span>
          <div className="flex space-x-2">
            <button className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 transition-colors">
              View Details
            </button>
            <button
              onClick={() => onApply?.(internship)}
              className="bg-blue-600 text-white px-4 py-1 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <img
              src={internship.logo}
              alt={internship.company}
              className="w-16 h-16 rounded-lg object-cover mr-4"
            />
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{internship.title}</h3>
              <div className="flex items-center text-gray-600 mb-2">
                <Building className="h-4 w-4 mr-1" />
                <span className="font-medium">{internship.company}</span>
                <div className="flex items-center ml-3">
                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                  <span className="text-sm">{internship.rating}</span>
                </div>
              </div>
              <span className="text-sm text-blue-600 font-medium">{internship.category}</span>
            </div>
          </div>
          
          <div className="flex flex-col items-end space-y-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getTypeColor(internship.type)}`}>
              {internship.type === 'pm-scheme' ? '🏛️ PM Scheme' : 'Regular'}
            </span>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchScoreColor(internship.matchScore)}`}>
              <TrendingUp className="h-3 w-3 inline mr-1" />
              {internship.matchScore}% match
            </div>
          </div>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">{internship.description}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
          <div className="flex items-center text-gray-600">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{internship.location}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock className="h-4 w-4 mr-2" />
            <span>{internship.duration}</span>
          </div>
          <div className="flex items-center text-green-600">
            <DollarSign className="h-4 w-4 mr-2" />
            <span className="font-medium">{internship.stipend}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Users className="h-4 w-4 mr-2" />
            <span>{internship.applicants} applied</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {internship.skills.slice(0, 4).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {skill}
            </span>
          ))}
          {internship.skills.length > 4 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
              +{internship.skills.length - 4} more
            </span>
          )}
        </div>

        {internship.benefits && internship.benefits.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Benefits:</h4>
            <div className="flex flex-wrap gap-2">
              {internship.benefits.slice(0, 3).map((benefit, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full flex items-center"
                >
                  <Award className="h-3 w-3 mr-1" />
                  {benefit}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="text-sm text-gray-600">
            <span className="font-medium">Deadline:</span> {internship.deadline}
          </div>
          <div className="flex space-x-2">
            <button className="flex items-center px-4 py-2 text-blue-600 border border-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
              <MapPin className="h-4 w-4 mr-2" />
              View Details
            </button>
            <button
              onClick={() => onApply?.(internship)}
              className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}