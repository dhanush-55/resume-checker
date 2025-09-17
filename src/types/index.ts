export interface User {
  id: string;
  email: string;
  name: string;
  role: 'hr' | 'jobseeker';
  company?: string;
}

export interface Resume {
  id: string;
  fileName: string;
  uploadDate: string;
  score: number;
  skills: string[];
  experience: string[];
  education: string[];
  projects: string[];
  feedback: string[];
  missingSkills: string[];
  userId: string;
  jobId?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
  experience: string;
  location: string;
}

export interface SkillGap {
  skill: string;
  importance: 'high' | 'medium' | 'low';
  trend: 'rising' | 'stable' | 'declining';
  suggestedCourses: Course[];
}

export interface Course {
  title: string;
  provider: string;
  rating: number;
  duration: string;
  url: string;
}

export interface AnalyticsData {
  totalResumes: number;
  averageScore: number;
  topSkills: Array<{ skill: string; count: number }>;
  skillGaps: Array<{ gap: string; frequency: number }>;
  scoreDistribution: Array<{ range: string; count: number }>;
}