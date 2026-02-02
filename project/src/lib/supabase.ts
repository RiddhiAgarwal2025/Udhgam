// Supabase removed. File no longer needed.

export type Profile = {
  id: string;
  name: string;
  age?: number;
  gender: string;
  institution: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
};

export type Skill = {
  id: string;
  user_id: string;
  name: string;
  score: number;
  is_completed: boolean;
  description: string;
  category: string;
  created_at: string;
};

export type WorkItem = {
  id: string;
  user_id: string;
  title: string;
  description: string;
  status: string;
  performance_score: number;
  feedback: string;
  skill_tags: string[];
  created_at: string;
};

export type Company = {
  id: string;
  name: string;
  logo_url?: string;
  description: string;
  created_at: string;
};

export type Project = {
  id: string;
  company_id: string;
  title: string;
  description: string;
  required_skills: string[];
  created_at: string;
};
