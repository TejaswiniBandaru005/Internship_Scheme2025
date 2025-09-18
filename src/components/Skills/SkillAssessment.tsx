import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { X, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

interface SkillAssessmentProps {
  onComplete: () => void;
}

export default function SkillAssessment({ onComplete }: SkillAssessmentProps) {
  const { updateProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    education: '',
    skills: [] as string[],
    interests: [] as string[],
    experience: 0,
    location: '',
    careerGoals: '',
    learningSpeed: 'moderate' as 'slow' | 'moderate' | 'fast',
    socioEconomicBackground: 'middle' as 'low' | 'middle' | 'high',
    preferredLanguage: 'English'
  });

  const steps = [
    {
      title: 'Education Background',
      description: 'Tell us about your educational qualifications'
    },
    {
      title: 'Current Skills',
      description: 'What skills do you already have?'
    },
    {
      title: 'Interests & Goals',
      description: 'What are you passionate about?'
    },
    {
      title: 'Personal Details',
      description: 'Help us personalize your experience'
    }
  ];

  const educationOptions = [
    'Below 10th Class',
    '10th Class',
    '12th Class Science',
    '12th Class Commerce',
    '12th Class Arts',
    'Diploma',
    'Graduate',
    'Post Graduate',
    'Other'
  ];

  const skillOptions = [
    'Basic Computer',
    'Microsoft Office',
    'English',
    'Hindi',
    'Mathematics',
    'Communication',
    'Problem Solving',
    'Teamwork',
    'Leadership',
    'Time Management',
    'Customer Service',
    'Sales',
    'Marketing',
    'Accounting',
    'Data Entry'
  ];

  const interestOptions = [
    'Technology',
    'Healthcare',
    'Education',
    'Finance',
    'Marketing',
    'Design',
    'Sales',
    'Manufacturing',
    'Agriculture',
    'Tourism',
    'Food Service',
    'Retail',
    'Construction',
    'Transportation',
    'Entertainment'
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete the assessment and update profile
      updateProfile(formData);
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.education !== '';
      case 1:
        return formData.skills.length > 0;
      case 2:
        return formData.interests.length > 0 && formData.careerGoals.trim() !== '';
      case 3:
        return formData.location.trim() !== '';
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">What's your highest education level?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {educationOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setFormData(prev => ({ ...prev, education: option }))}
                  className={`p-3 text-left rounded-lg border-2 transition-all ${
                    formData.education === option
                      ? 'border-blue-500 bg-blue-50 text-blue-900'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Select your current skills</h3>
            <p className="text-gray-600">Choose all that apply to you</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {skillOptions.map((skill) => (
                <button
                  key={skill}
                  onClick={() => handleSkillToggle(skill)}
                  className={`p-3 text-sm rounded-lg border-2 transition-all ${
                    formData.skills.includes(skill)
                      ? 'border-blue-500 bg-blue-50 text-blue-900'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                Selected: {formData.skills.length} skills
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">What are your interests?</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => handleInterestToggle(interest)}
                    className={`p-3 text-sm rounded-lg border-2 transition-all ${
                      formData.interests.includes(interest)
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What are your career goals? *
              </label>
              <textarea
                value={formData.careerGoals}
                onChange={(e) => setFormData(prev => ({ ...prev, careerGoals: e.target.value }))}
                placeholder="e.g., I want to become a data analyst and work with technology companies"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location (City, State) *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                placeholder="e.g., Mumbai, Maharashtra"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Work Experience
              </label>
              <select
                value={formData.experience}
                onChange={(e) => setFormData(prev => ({ ...prev, experience: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value={0}>Fresher / No experience</option>
                <option value={1}>1-2 years</option>
                <option value={3}>3-5 years</option>
                <option value={6}>5+ years</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Learning Speed
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'slow', label: 'I prefer taking time to learn thoroughly' },
                  { value: 'moderate', label: 'I learn at a steady pace' },
                  { value: 'fast', label: 'I like to learn quickly and efficiently' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFormData(prev => ({ ...prev, learningSpeed: option.value as any }))}
                    className={`p-3 text-sm text-center rounded-lg border-2 transition-all ${
                      formData.learningSpeed === option.value
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Language
              </label>
              <select
                value={formData.preferredLanguage}
                onChange={(e) => setFormData(prev => ({ ...prev, preferredLanguage: e.target.value }))}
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
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Skill Assessment</h2>
            <p className="text-gray-600 mt-1">Help us create your personalized learning path</p>
          </div>
          <button
            onClick={onComplete}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900">{steps[currentStep].title}</h3>
            <p className="text-gray-600 mt-1">{steps[currentStep].description}</p>
          </div>

          {renderStep()}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="flex items-center px-4 py-2 text-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed hover:text-gray-800 transition-colors"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </button>

          <div className="flex space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === currentStep
                    ? 'bg-blue-600'
                    : index < currentStep
                    ? 'bg-green-500'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {currentStep === steps.length - 1 ? (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Complete Assessment
              </>
            ) : (
              <>
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}