import { Resume, SkillGap, AnalyticsData } from '../types';

export const mockResumes: Resume[] = [
  {
    id: '1',
    fileName: 'john_resume.pdf',
    uploadDate: '2024-01-15',
    score: 85,
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git', 'AWS', 'MongoDB'],
    experience: ['5+ years in full-stack development', 'Led team of 4 developers', 'Built scalable web applications'],
    education: ['BS Computer Science - MIT', 'AWS Certified Developer'],
    projects: ['E-commerce Platform', 'Task Management System', 'Real-time Chat App'],
    feedback: [
      'Add more specific metrics to quantify achievements',
      'Include leadership experience details',
      'Consider adding industry certifications'
    ],
    missingSkills: ['Docker', 'Kubernetes', 'TypeScript', 'GraphQL', 'Redis', 'Jenkins'],
    userId: '1',
    jobId: '1'
  },
  {
    id: '2',
    fileName: 'xavier_resume.pdf',
    uploadDate: '2024-01-14',
    score: 78,
    skills: ['Java', 'Spring Boot', 'MySQL', 'Angular', 'REST APIs', 'JUnit'],
    experience: ['3 years in backend development', 'Microservices architecture', 'API development'],
    education: ['MS Software Engineering - Stanford'],
    projects: ['Banking System', 'Inventory Management', 'User Authentication Service'],
    feedback: [
      'Strengthen frontend skills section',
      'Add cloud platform experience',
      'Include more recent projects'
    ],
    missingSkills: ['React', 'AWS', 'Docker', 'MongoDB', 'Node.js'],
    userId: '2',
    jobId: '1'
  }
];

export const mockSkillGaps: SkillGap[] = [
  {
    skill: 'Docker',
    importance: 'high',
    trend: 'rising',
    suggestedCourses: [
      {
        title: 'Docker Mastery',
        provider: 'Udemy',
        rating: 4.8,
        duration: '12 hours',
        url: '#'
      },
      {
        title: 'Container Fundamentals',
        provider: 'Coursera',
        rating: 4.7,
        duration: '6 weeks',
        url: '#'
      }
    ]
  },
  {
    skill: 'TypeScript',
    importance: 'high',
    trend: 'rising',
    suggestedCourses: [
      {
        title: 'TypeScript Complete Guide',
        provider: 'Udemy',
        rating: 4.9,
        duration: '10 hours',
        url: '#'
      },
      {
        title: 'Advanced TypeScript',
        provider: 'Pluralsight',
        rating: 4.6,
        duration: '8 hours',
        url: '#'
      }
    ]
  },
  {
    skill: 'Kubernetes',
    importance: 'medium',
    trend: 'rising',
    suggestedCourses: [
      {
        title: 'Kubernetes Fundamentals',
        provider: 'Linux Academy',
        rating: 4.7,
        duration: '15 hours',
        url: '#'
      }
    ]
  },
  {
    skill: 'GraphQL',
    importance: 'medium',
    trend: 'stable',
    suggestedCourses: [
      {
        title: 'Modern GraphQL',
        provider: 'Udemy',
        rating: 4.5,
        duration: '8 hours',
        url: '#'
      }
    ]
  },
  {
    skill: 'Redis',
    importance: 'low',
    trend: 'stable',
    suggestedCourses: [
      {
        title: 'Redis Essentials',
        provider: 'Pluralsight',
        rating: 4.4,
        duration: '4 hours',
        url: '#'
      }
    ]
  }
];

export const mockAnalyticsData: AnalyticsData = {
  totalResumes: 1247,
  averageScore: 73,
  topSkills: [
    { skill: 'JavaScript', count: 892 },
    { skill: 'Python', count: 756 },
    { skill: 'React', count: 634 },
    { skill: 'Node.js', count: 523 },
    { skill: 'SQL', count: 487 },
    { skill: 'Java', count: 445 },
    { skill: 'AWS', count: 378 },
    { skill: 'Git', count: 823 }
  ],
  skillGaps: [
    { gap: 'Docker', frequency: 68 },
    { gap: 'Kubernetes', frequency: 45 },
    { gap: 'TypeScript', frequency: 42 },
    { gap: 'GraphQL', frequency: 38 },
    { gap: 'Redux', frequency: 35 },
    { gap: 'Jenkins', frequency: 32 }
  ],
  scoreDistribution: [
    { range: '0-20', count: 34 },
    { range: '21-40', count: 87 },
    { range: '41-60', count: 234 },
    { range: '61-80', count: 456 },
    { range: '81-100', count: 436 }
  ]
};

// Resume parsing simulation
export const parseResume = (file: File): Promise<Resume> => {
  return new Promise((resolve) => {
    // Simulate file processing delay
    setTimeout(() => {
      const resumeData: Resume = {
        id: Math.random().toString(36),
        fileName: file.name,
        uploadDate: new Date().toISOString().split('T')[0],
        score: Math.floor(Math.random() * 40) + 60, // Score between 60-100
        skills: ['JavaScript', 'React', 'HTML/CSS', 'Git', 'Python', 'SQL'].sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 4) + 4),
        experience: [
          'Software development experience',
          'Team collaboration',
          'Problem-solving skills',
          'Project management'
        ].sort(() => 0.5 - Math.random()).slice(0, 3),
        education: ['Bachelor\'s Degree in Computer Science', 'Relevant certifications'],
        projects: ['Web Application', 'Mobile App', 'API Development'].sort(() => 0.5 - Math.random()).slice(0, 2),
        feedback: [
          'Consider adding more technical skills',
          'Quantify achievements with specific metrics',
          'Include relevant industry experience'
        ],
        missingSkills: ['Docker', 'Kubernetes', 'TypeScript', 'AWS', 'MongoDB', 'Jenkins'].sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 3) + 3),
        userId: 'current-user',
        jobId: 'sample-job'
      };
      resolve(resumeData);
    }, 3000); // 3 second delay to simulate processing
  });
};