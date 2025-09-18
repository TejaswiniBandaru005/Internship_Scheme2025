import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'learner' | 'trainer' | 'policymaker';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  profile?: LearnerProfile;
}

export interface LearnerProfile {
  education: string;
  skills: string[];
  interests: string[];
  experience: number;
  location: string;
  careerGoals: string;
  learningSpeed: 'slow' | 'moderate' | 'fast';
  socioEconomicBackground: 'low' | 'middle' | 'high';
  preferredLanguage: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (profile: Partial<LearnerProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock user data based on email
    const mockUsers: Record<string, User> = {
      'learner@demo.com': {
        id: '1',
        name: 'Priya Sharma',
        email: 'learner@demo.com',
        role: 'learner',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        profile: {
          education: 'Class 12th Science',
          skills: ['Basic Computer', 'English', 'Mathematics'],
          interests: ['Technology', 'Healthcare', 'Digital Marketing'],
          experience: 0,
          location: 'Mumbai, Maharashtra',
          careerGoals: 'Want to become a data analyst and work with technology companies',
          learningSpeed: 'moderate',
          socioEconomicBackground: 'middle',
          preferredLanguage: 'Hindi'
        }
      },
      'trainer@demo.com': {
        id: '2',
        name: 'Dr. Rajesh Kumar',
        email: 'trainer@demo.com',
        role: 'trainer',
        avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
      },
      'policy@demo.com': {
        id: '3',
        name: 'Smt. Anitha Nair',
        email: 'policy@demo.com',
        role: 'policymaker',
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
      }
    };

    const userData = mockUsers[email];
    if (userData) {
      setUser(userData);
    } else {
      throw new Error('Invalid credentials');
    }
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (profile: Partial<LearnerProfile>) => {
    if (user && user.role === 'learner') {
      setUser({
        ...user,
        profile: { ...user.profile, ...profile } as LearnerProfile
      });
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}