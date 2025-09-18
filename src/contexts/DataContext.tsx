import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  nsqfLevel: number;
  sector: string;
  skills: string[];
  demand: 'high' | 'medium' | 'low';
  certification: string;
  image: string;
  rating: number;
  enrolled: number;
  salary: string;
  placement: number;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  courses: Course[];
  timeline: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  marketDemand: number;
  avgSalary: string;
}

export interface SkillDemand {
  skill: string;
  demand: number;
  growth: number;
  sector: string;
}

interface DataContextType {
  courses: Course[];
  careerPaths: CareerPath[];
  skillDemands: SkillDemand[];
  recommendations: Course[];
  loading: boolean;
  getRecommendations: (profile: any) => Course[];
  getCareerPaths: (interests: string[]) => CareerPath[];
  getSkillTrends: () => SkillDemand[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<Course[]>([]);
  const [careerPaths, setCareerPaths] = useState<CareerPath[]>([]);
  const [skillDemands, setSkillDemands] = useState<SkillDemand[]>([]);
  const [recommendations, setRecommendations] = useState<Course[]>([]);

  useEffect(() => {
    // Simulate data loading
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockCourses: Course[] = [
        {
          id: '1',
          title: 'Data Analytics with Python',
          description: 'Comprehensive course covering data analysis, visualization, and machine learning basics',
          duration: '6 months',
          level: 'Intermediate',
          nsqfLevel: 5,
          sector: 'IT & Technology',
          skills: ['Python', 'Data Analysis', 'SQL', 'Excel', 'Tableau'],
          demand: 'high',
          certification: 'NSDC Certified Data Analyst',
          image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=400',
          rating: 4.8,
          enrolled: 2450,
          salary: '₹4-8 LPA',
          placement: 92
        },
        {
          id: '2',
          title: 'Digital Marketing Specialist',
          description: 'Learn SEO, SEM, social media marketing, and analytics for digital business growth',
          duration: '4 months',
          level: 'Beginner',
          nsqfLevel: 4,
          sector: 'Marketing & Sales',
          skills: ['SEO', 'Google Ads', 'Social Media', 'Content Marketing', 'Analytics'],
          demand: 'high',
          certification: 'Google & Facebook Certified',
          image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400',
          rating: 4.6,
          enrolled: 3200,
          salary: '₹3-6 LPA',
          placement: 88
        },
        {
          id: '3',
          title: 'Healthcare Assistant',
          description: 'Training for patient care, medical procedures, and healthcare support services',
          duration: '3 months',
          level: 'Beginner',
          nsqfLevel: 3,
          sector: 'Healthcare',
          skills: ['Patient Care', 'Medical Equipment', 'First Aid', 'Documentation'],
          demand: 'medium',
          certification: 'Ministry of Health Certified',
          image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=400',
          rating: 4.4,
          enrolled: 1800,
          salary: '₹2-4 LPA',
          placement: 85
        },
        {
          id: '7',
          title: 'AI/ML Engineering',
          description: 'Advanced artificial intelligence and machine learning development',
          duration: '10 months',
          level: 'Advanced',
          nsqfLevel: 7,
          sector: 'IT & Technology',
          skills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP'],
          demand: 'high',
          certification: 'AI/ML Professional Certificate',
          image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
          rating: 4.9,
          enrolled: 1200,
          salary: '₹12-25 LPA',
          placement: 96
        },
        {
          id: '8',
          title: 'Cybersecurity Specialist',
          description: 'Comprehensive cybersecurity training covering threat analysis and prevention',
          duration: '7 months',
          level: 'Intermediate',
          nsqfLevel: 6,
          sector: 'IT & Technology',
          skills: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Compliance'],
          demand: 'high',
          certification: 'Certified Cybersecurity Professional',
          image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400',
          rating: 4.7,
          enrolled: 890,
          salary: '₹8-16 LPA',
          placement: 91
        },
        {
          id: '4',
          title: 'Web Development Bootcamp',
          description: 'Full-stack web development using modern frameworks and technologies',
          duration: '8 months',
          level: 'Intermediate',
          nsqfLevel: 6,
          sector: 'IT & Technology',
          skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'Database'],
          demand: 'high',
          certification: 'Industry Recognized Certificate',
          image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=400',
          rating: 4.9,
          enrolled: 1950,
          salary: '₹5-12 LPA',
          placement: 94
        },
        {
          id: '5',
          title: 'Renewable Energy Technician',
          description: 'Solar panel installation, wind energy systems, and sustainable technology',
          duration: '5 months',
          level: 'Intermediate',
          nsqfLevel: 4,
          sector: 'Energy',
          skills: ['Solar Systems', 'Electrical Safety', 'Maintenance', 'Green Technology'],
          demand: 'medium',
          certification: 'MNRE Certified Technician',
          image: 'https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg?auto=compress&cs=tinysrgb&w=400',
          rating: 4.3,
          enrolled: 980,
          salary: '₹3-5 LPA',
          placement: 78
        },
        {
          id: '6',
          title: 'Financial Services Associate',
          description: 'Banking operations, investment advisory, and financial product knowledge',
          duration: '4 months',
          level: 'Beginner',
          nsqfLevel: 4,
          sector: 'Banking & Finance',
          skills: ['Banking Operations', 'Investment Planning', 'Customer Service', 'Compliance'],
          demand: 'medium',
          certification: 'NISM & IIBF Certified',
          image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=400',
          rating: 4.2,
          enrolled: 2100,
          salary: '₹3-6 LPA',
          placement: 82
        }
      ];

      const mockCareerPaths: CareerPath[] = [
        {
          id: '1',
          title: 'Data Science Career Path',
          description: 'From beginner to advanced data scientist with hands-on projects',
          courses: [mockCourses[0], mockCourses[3]],
          timeline: '12-18 months',
          difficulty: 'intermediate',
          marketDemand: 95,
          avgSalary: '₹8-15 LPA'
        },
        {
          id: '2',
          title: 'Digital Business Growth Path',
          description: 'Complete digital marketing and web presence expertise',
          courses: [mockCourses[1], mockCourses[3]],
          timeline: '8-12 months',
          difficulty: 'beginner',
          marketDemand: 88,
          avgSalary: '₹4-8 LPA'
        }
      ];

      const mockSkillDemands: SkillDemand[] = [
        { skill: 'Data Analysis', demand: 95, growth: 23, sector: 'Technology' },
        { skill: 'Digital Marketing', demand: 88, growth: 18, sector: 'Marketing' },
        { skill: 'Web Development', demand: 92, growth: 21, sector: 'Technology' },
        { skill: 'Healthcare Support', demand: 76, growth: 12, sector: 'Healthcare' },
        { skill: 'Green Energy', demand: 68, growth: 15, sector: 'Energy' },
        { skill: 'Financial Advisory', demand: 72, growth: 8, sector: 'Finance' }
      ];

      setCourses(mockCourses);
      setCareerPaths(mockCareerPaths);
      setSkillDemands(mockSkillDemands);
      setLoading(false);
    };

    loadData();
  }, []);

  const getRecommendations = (profile: any) => {
    if (!profile) return [];
    
    // AI-powered recommendation logic (simplified)
    const scored = courses.map(course => {
      let score = 0;
      
      // Interest matching
      if (profile.interests?.some((interest: string) => 
        course.sector.toLowerCase().includes(interest.toLowerCase()) ||
        course.skills.some(skill => skill.toLowerCase().includes(interest.toLowerCase()))
      )) {
        score += 40;
      }
      
      // Skill alignment
      const matchingSkills = course.skills.filter(skill => 
        profile.skills?.some((userSkill: string) => 
          skill.toLowerCase().includes(userSkill.toLowerCase())
        )
      );
      score += matchingSkills.length * 10;
      
      // Career goal matching
      if (profile.careerGoals && course.description.toLowerCase().includes(
        profile.careerGoals.toLowerCase().split(' ')[0]
      )) {
        score += 30;
      }
      
      // Market demand bonus
      if (course.demand === 'high') score += 20;
      if (course.demand === 'medium') score += 10;
      
      return { ...course, score };
    });
    
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(({ score, ...course }) => course); // Remove score from final result
  };

  const getCareerPaths = (interests: string[]) => {
    return careerPaths.filter(path =>
      interests.some(interest =>
        path.description.toLowerCase().includes(interest.toLowerCase()) ||
        path.courses.some(course => 
          course.sector.toLowerCase().includes(interest.toLowerCase())
        )
      )
    );
  };

  const getSkillTrends = () => {
    return skillDemands.sort((a, b) => b.demand - a.demand);
  };

  return (
    <DataContext.Provider value={{
      courses,
      careerPaths,
      skillDemands,
      recommendations,
      loading,
      getRecommendations,
      getCareerPaths,
      getSkillTrends
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}