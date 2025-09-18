import React from 'react';
import { BookOpen } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-600"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="h-12 w-12 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">SkillPath AI</h2>
        <p className="text-gray-600">Loading your personalized experience...</p>
      </div>
    </div>
  );
}