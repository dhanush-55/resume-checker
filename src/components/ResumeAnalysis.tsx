import React from 'react';
import { CheckCircle, AlertTriangle, TrendingUp, BookOpen, Star } from 'lucide-react';
import { Resume, SkillGap } from '../types';

interface ResumeAnalysisProps {
  resume: Resume;
  skillGaps: SkillGap[];
}

export default function ResumeAnalysis({ resume, skillGaps }: ResumeAnalysisProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 border-green-200';
    if (score >= 60) return 'bg-yellow-100 border-yellow-200';
    return 'bg-red-100 border-red-200';
  };

  return (
    <div className="space-y-6">
      {/* Score Overview */}
      <div className={`rounded-lg border-2 p-6 ${getScoreBgColor(resume.score)}`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Resume Score</h2>
            <p className="text-gray-600">Overall assessment based on job requirements</p>
          </div>
          <div className="text-right">
            <div className={`text-4xl font-bold ${getScoreColor(resume.score)} mb-2`}>
              {resume.score}/100
            </div>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(resume.score / 20)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Strengths</h3>
          </div>
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-gray-800 mb-2">Matched Skills</h4>
              <div className="flex flex-wrap gap-2">
                {resume.skills.slice(0, 8).map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 mb-2">Experience Highlights</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {resume.experience.slice(0, 3).map((exp, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {exp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Areas for Improvement */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <AlertTriangle className="w-6 h-6 text-yellow-500 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Areas for Improvement</h3>
          </div>
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-gray-800 mb-2">Missing Skills</h4>
              <div className="flex flex-wrap gap-2">
                {resume.missingSkills.slice(0, 6).map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 mb-2">Feedback Points</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                {resume.feedback.slice(0, 3).map((feedback, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {feedback}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Skill Gap Analysis */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center mb-6">
          <TrendingUp className="w-6 h-6 text-blue-500 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Skill Gap Analysis & Learning Path</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGaps.map((gap, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{gap.skill}</h4>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    gap.importance === 'high'
                      ? 'bg-red-100 text-red-800'
                      : gap.importance === 'medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-green-100 text-green-800'
                  }`}
                >
                  {gap.importance}
                </span>
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-3">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="capitalize">{gap.trend}</span>
              </div>
              <div className="space-y-2">
                {gap.suggestedCourses.slice(0, 2).map((course, courseIndex) => (
                  <div
                    key={courseIndex}
                    className="p-2 bg-gray-50 rounded border border-gray-100"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="text-sm font-medium text-gray-800">{course.title}</h5>
                      <div className="flex items-center text-xs text-gray-600">
                        <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                        {course.rating}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span>{course.provider}</span>
                      <span>{course.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}