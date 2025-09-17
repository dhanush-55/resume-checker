import React, { useState } from 'react';
import FileUpload from './FileUpload';
import ResumeAnalysis from './ResumeAnalysis';
import Templates from './Templates';
import { Resume, SkillGap } from '../types';
import { parseResume, mockSkillGaps } from '../data/mockData';
import { BookOpen, TrendingUp, Star, ExternalLink, Play } from 'lucide-react';

interface JobSeekerViewsProps {
  currentView: string;
}

export default function JobSeekerViews({ currentView }: JobSeekerViewsProps) {
  const [currentResume, setCurrentResume] = useState<Resume | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = async (file: File) => {
    setIsAnalyzing(true);
    try {
      const parsedResume = await parseResume(file);
      setCurrentResume(parsedResume);
    } catch (error) {
      console.error('Error parsing resume:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const learningPaths = [
    {
      title: 'Full-Stack Development',
      description: 'Master both frontend and backend technologies',
      skills: ['React', 'Node.js', 'MongoDB', 'Express.js'],
      duration: '12 weeks',
      level: 'Intermediate',
      rating: 4.9,
      students: '45k+',
      courses: [
        { name: 'React Fundamentals', provider: 'Coursera', duration: '3 weeks' },
        { name: 'Node.js Complete Guide', provider: 'Udemy', duration: '4 weeks' },
        { name: 'MongoDB Essentials', provider: 'Pluralsight', duration: '2 weeks' },
        { name: 'REST API Development', provider: 'edX', duration: '3 weeks' }
      ]
    },
    {
      title: 'DevOps & Cloud',
      description: 'Learn modern deployment and infrastructure management',
      skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
      duration: '10 weeks',
      level: 'Advanced',
      rating: 4.8,
      students: '32k+',
      courses: [
        { name: 'Docker Mastery', provider: 'Udemy', duration: '2 weeks' },
        { name: 'Kubernetes Fundamentals', provider: 'Linux Academy', duration: '3 weeks' },
        { name: 'AWS Solutions Architect', provider: 'AWS', duration: '4 weeks' },
        { name: 'CI/CD with Jenkins', provider: 'Coursera', duration: '1 week' }
      ]
    },
    {
      title: 'Modern Frontend',
      description: 'Build beautiful and performant user interfaces',
      skills: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Redux'],
      duration: '8 weeks',
      level: 'Intermediate',
      rating: 4.7,
      students: '28k+',
      courses: [
        { name: 'TypeScript Mastery', provider: 'Udemy', duration: '2 weeks' },
        { name: 'Next.js Complete Course', provider: 'Vercel', duration: '3 weeks' },
        { name: 'Advanced CSS & Tailwind', provider: 'Frontend Masters', duration: '2 weeks' },
        { name: 'State Management', provider: 'Redux', duration: '1 week' }
      ]
    }
  ];

  if (currentView === 'analyze') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Resume Analysis</h1>
          <p className="text-gray-600">Upload your resume to get detailed feedback and improvement suggestions</p>
        </div>

        {!currentResume && !isAnalyzing && (
          <FileUpload onFileUpload={handleFileUpload} isAnalyzing={isAnalyzing} />
        )}

        {isAnalyzing && (
          <FileUpload onFileUpload={handleFileUpload} isAnalyzing={isAnalyzing} />
        )}

        {currentResume && !isAnalyzing && (
          <div className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-green-800">Analysis Complete!</h3>
                  <div className="mt-1 text-sm text-green-700">
                    <p>Your resume has been successfully analyzed. Review the feedback below.</p>
                  </div>
                </div>
              </div>
            </div>

            <ResumeAnalysis resume={currentResume} skillGaps={mockSkillGaps} />

            <div className="text-center">
              <button
                onClick={() => {
                  setCurrentResume(null);
                  setIsAnalyzing(false);
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Analyze Another Resume
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (currentView === 'templates') {
    return <Templates />;
  }

  if (currentView === 'learning') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Learning Paths</h1>
          <p className="text-gray-600">Personalized learning recommendations based on industry trends and your skill gaps</p>
        </div>

        {/* Trending Skills */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-6 h-6 text-blue-500 mr-2" />
            Trending Skills in Tech
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['TypeScript', 'Docker', 'Kubernetes', 'GraphQL', 'Next.js', 'AWS', 'MongoDB', 'Redux'].map((skill) => (
              <div key={skill} className="p-3 bg-blue-50 rounded-lg text-center">
                <div className="font-medium text-gray-900">{skill}</div>
                <div className="text-sm text-blue-600 flex items-center justify-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Rising
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Paths */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {learningPaths.map((path, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{path.title}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    path.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                    path.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {path.level}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{path.description}</p>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 mr-1" />
                    {path.duration}
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                    {path.rating}
                  </div>
                  <div className="flex items-center">
                    <span className="w-4 h-4 mr-1">👥</span>
                    {path.students}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-gray-800 mb-2">Key Skills</h4>
                  <div className="flex flex-wrap gap-1">
                    {path.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <h4 className="font-medium text-gray-800">Course Breakdown</h4>
                  {path.courses.slice(0, 3).map((course, courseIndex) => (
                    <div key={courseIndex} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">{course.name}</span>
                      <span className="text-gray-500">{course.duration}</span>
                    </div>
                  ))}
                  {path.courses.length > 3 && (
                    <div className="text-sm text-gray-500">+{path.courses.length - 3} more courses</div>
                  )}
                </div>

                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <Play className="w-4 h-4 mr-2" />
                  Start Learning Path
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Courses */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Skill Boosters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockSkillGaps.map((gap, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{gap.skill}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    gap.importance === 'high' ? 'bg-red-100 text-red-800' :
                    gap.importance === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {gap.importance} priority
                  </span>
                </div>
                
                <div className="space-y-2">
                  {gap.suggestedCourses.slice(0, 2).map((course, courseIndex) => (
                    <div key={courseIndex} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div>
                        <div className="text-sm font-medium text-gray-800">{course.title}</div>
                        <div className="text-xs text-gray-600">{course.provider} • {course.duration}</div>
                      </div>
                      <div className="flex items-center text-xs text-gray-600">
                        <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                        {course.rating}
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-3 text-sm bg-gray-100 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                  <ExternalLink className="w-3 h-3 mr-1" />
                  View Courses
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}