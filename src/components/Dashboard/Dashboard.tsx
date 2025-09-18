import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import LearnerDashboard from './LearnerDashboard';
import TrainerDashboard from './TrainerDashboard';
import PolicymakerDashboard from './PolicymakerDashboard';
import InternshipsPage from '../Pages/InternshipsPage';
import CoursesPage from '../Pages/CoursesPage';
import CareerPathPage from '../Pages/CareerPathPage';
import ProgressPage from '../Pages/ProgressPage';
import MarketTrendsPage from '../Pages/MarketTrendsPage';
import ProfilePage from '../Pages/ProfilePage';
import AssessmentsPage from '../Pages/AssessmentsPage';
import SkillAssessment from '../Skills/SkillAssessment';
import CourseAssessment from '../Skills/CourseAssessment';
import ChatBot from '../AI/ChatBot';

export default function Dashboard() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderContent = () => {
    // Common pages for all roles
    switch (currentPage) {
      case 'courses':
        return <CoursesPage />;
      case 'career':
        return <CareerPathPage />;
      case 'internships':
        return <InternshipsPage />;
      case 'progress':
        return <ProgressPage />;
      case 'trends':
        return <MarketTrendsPage />;
      case 'profile':
        return <ProfilePage />;
      case 'assessments':
        return <AssessmentsPage />;
      case 'skill-assessment':
        return <SkillAssessment onComplete={() => setCurrentPage('dashboard')} />;
      case 'dashboard':
      default:
        switch (user?.role) {
          case 'learner':
            return <LearnerDashboard />;
          case 'trainer':
            return <TrainerDashboard />;
          case 'policymaker':
            return <PolicymakerDashboard />;
          default:
            return <LearnerDashboard />;
        }
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        open={sidebarOpen} 
        setOpen={setSidebarOpen}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
      <ChatBot />
    </div>
  );
}