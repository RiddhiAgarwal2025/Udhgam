import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import { supabase, Profile, Skill } from '../lib/supabase';

type Page = 'home' | 'profile' | 'skill-stats' | 'work' | 'projects' | 'skill-flow';

type AppContextType = {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  setProfile: (profile: Profile | null) => void;
  currentFlowStep: number;
  setCurrentFlowStep: (step: number) => void;
  userId: string | null;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [currentFlowStep, setCurrentFlowStep] = useState<number>(0);


  // Mock user authentication on mount
  useEffect(() => {
    const user = { id: 'mock-user', email: 'mock@example.com' };
    setUserId(user.id);
    setProfile({
      id: 'mock-user',
      name: 'Alex Johnson',
      age: 24,
      gender: 'Non-binary',
      institution: 'Tech University',
      avatar_url: null,
      email: 'mock@example.com',
    });
    setSkills([
      { user_id: 'mock-user', name: 'React Development', score: 85, is_completed: true, description: 'Frontend framework expertise', category: 'Frontend' },
      { user_id: 'mock-user', name: 'TypeScript', score: 90, is_completed: true, description: 'Type-safe JavaScript', category: 'Languages' },
      { user_id: 'mock-user', name: 'Node.js', score: 75, is_completed: true, description: 'Backend development', category: 'Backend' },
      { user_id: 'mock-user', name: 'Database Design', score: 0, is_completed: false, description: 'SQL and NoSQL databases', category: 'Backend' },
      { user_id: 'mock-user', name: 'System Architecture', score: 0, is_completed: false, description: 'Scalable system design', category: 'Architecture' },
      { user_id: 'mock-user', name: 'DevOps', score: 60, is_completed: false, description: 'CI/CD and deployment', category: 'Operations' },
    ]);
  }, []);



  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        profile,
        setProfile,
        skills,
        setSkills,
        currentFlowStep,
        setCurrentFlowStep,
        userId,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
