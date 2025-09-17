import React, { useState } from 'react';
import { Users, Filter, Search, Download, Eye, Star, Calendar, MapPin, DollarSign, Building, Plus } from 'lucide-react';
import { mockResumes, mockAnalyticsData } from '../data/mockData';

interface HRViewsProps {
  currentView: string;
}

export default function HRViews({ currentView }: HRViewsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState('all');
  const [sortBy, setSortBy] = useState('score');

  const jobs = [
    {
      id: '1',
      title: 'Senior Full-Stack Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      salary: '$120k - $150k',
      type: 'Full-time',
      posted: '2024-01-10',
      applicants: 45,
      status: 'Active',
      requiredSkills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB']
    },
    {
      id: '2',
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      salary: '$90k - $110k',
      type: 'Full-time',
      posted: '2024-01-08',
      applicants: 28,
      status: 'Active',
      requiredSkills: ['React', 'JavaScript', 'CSS', 'HTML', 'Git']
    },
    {
      id: '3',
      title: 'DevOps Engineer',
      company: 'CloudTech',
      location: 'Seattle, WA',
      salary: '$110k - $140k',
      type: 'Full-time',
      posted: '2024-01-05',
      applicants: 32,
      status: 'Active',
      requiredSkills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Python']
    }
  ];

  if (currentView === 'candidates') {
    const filteredResumes = mockResumes.filter(resume => 
      resume.fileName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sortedResumes = [...filteredResumes].sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score;
      if (sortBy === 'date') return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime();
      if (sortBy === 'name') return a.fileName.localeCompare(b.fileName);
      return 0;
    });

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Candidate Management</h1>
            <p className="text-gray-600">Review and rank candidate resumes</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Export Results
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search candidates..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <select
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Positions</option>
              {jobs.map(job => (
                <option key={job.id} value={job.id}>{job.title}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="score">Sort by Score</option>
              <option value="date">Sort by Date</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>
        </div>

        {/* Candidates List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Candidates ({sortedResumes.length})
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {sortedResumes.map((resume, index) => (
              <div key={resume.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                        resume.score >= 80 ? 'bg-green-500' : resume.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}>
                        {resume.score}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{resume.fileName}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                        <span>Uploaded: {new Date(resume.uploadDate).toLocaleDateString()}</span>
                        <span>•</span>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 mr-1" />
                          Rank #{index + 1}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </button>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Contact
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 mb-2">Skills Match</h4>
                    <div className="flex flex-wrap gap-1">
                      {resume.skills.slice(0, 4).map((skill, skillIndex) => (
                        <span key={skillIndex} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                          {skill}
                        </span>
                      ))}
                      {resume.skills.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{resume.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 mb-2">Missing Skills</h4>
                    <div className="flex flex-wrap gap-1">
                      {resume.missingSkills.slice(0, 3).map((skill, skillIndex) => (
                        <span key={skillIndex} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                          {skill}
                        </span>
                      ))}
                      {resume.missingSkills.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{resume.missingSkills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 mb-2">Experience</h4>
                    <div className="text-sm text-gray-600">
                      {resume.experience[0] || 'No experience listed'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'jobs') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Job Postings</h1>
            <p className="text-gray-600">Manage your active job positions</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Post New Job
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
                  <div className="flex items-center text-gray-600 text-sm">
                    <Building className="w-4 h-4 mr-1" />
                    {job.company}
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  job.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {job.status}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin className="w-4 h-4 mr-2" />
                  {job.location}
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                  <DollarSign className="w-4 h-4 mr-2" />
                  {job.salary}
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Posted {new Date(job.posted).toLocaleDateString()}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-800 mb-2">Required Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {job.requiredSkills.map((skill, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-1" />
                  {job.applicants} applicants
                </div>
                <div className="flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View Candidates
                  </button>
                  <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (currentView === 'analytics') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics & Insights</h1>
          <p className="text-gray-600">Detailed analytics and recruitment insights</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-500 rounded-lg mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Applicants</p>
                <p className="text-2xl font-bold text-gray-900">{mockAnalyticsData.totalResumes}</p>
                <p className="text-sm text-green-600 mt-1">+15% this month</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-500 rounded-lg mr-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Resume Score</p>
                <p className="text-2xl font-bold text-gray-900">{mockAnalyticsData.averageScore}</p>
                <p className="text-sm text-green-600 mt-1">+8% improvement</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-500 rounded-lg mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">High Scorers</p>
                <p className="text-2xl font-bold text-gray-900">436</p>
                <p className="text-sm text-yellow-600 mt-1">Score 80+</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-500 rounded-lg mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Active Jobs</p>
                <p className="text-2xl font-bold text-gray-900">{jobs.length}</p>
                <p className="text-sm text-purple-600 mt-1">Currently hiring</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Skills in Applications</h3>
            <div className="space-y-4">
              {mockAnalyticsData.topSkills.map((skill, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-20 text-sm text-gray-600 mr-4">{skill.skill}</div>
                  <div className="flex-1">
                    <div className="bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${(skill.count / Math.max(...mockAnalyticsData.topSkills.map(s => s.count))) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="w-16 text-sm font-medium text-gray-900 text-right ml-4">
                    {skill.count}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Score Distribution</h3>
            <div className="grid grid-cols-2 gap-4">
              {mockAnalyticsData.scoreDistribution.map((dist, index) => (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{dist.count}</div>
                  <div className="text-sm text-gray-600">{dist.range} points</div>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        dist.range === '81-100' ? 'bg-green-500' :
                        dist.range === '61-80' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${(dist.count / Math.max(...mockAnalyticsData.scoreDistribution.map(d => d.count))) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skill Gaps */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Common Skill Gaps</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockAnalyticsData.skillGaps.map((gap, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{gap.gap}</h4>
                  <span className="text-sm text-gray-600">{gap.frequency}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${gap.frequency}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  {gap.frequency}% of candidates missing this skill
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}