import React from 'react';
import { BarChart3, Users, FileText, TrendingUp, Star, Award } from 'lucide-react';
import { AnalyticsData } from '../types';

interface DashboardProps {
  currentUser: any;
  analyticsData: AnalyticsData;
}

export default function Dashboard({ currentUser, analyticsData }: DashboardProps) {
  const isHR = currentUser?.role === 'hr';

  const StatCard = ({ icon: Icon, title, value, change, color }: any) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${color} mr-4`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className="text-sm text-green-600 mt-1">
              <TrendingUp className="w-4 h-4 inline mr-1" />
              {change}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  const ChartCard = ({ title, data, type }: any) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      {type === 'bar' ? (
        <div className="space-y-4">
          {data.map((item: any, index: number) => (
            <div key={index} className="flex items-center">
              <div className="w-20 text-sm text-gray-600 mr-4">{item.label}</div>
              <div className="flex-1">
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(item.value / Math.max(...data.map((d: any) => d.value))) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="w-12 text-sm font-medium text-gray-900 text-right ml-4">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {data.map((item: any, index: number) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{item.value}</div>
              <div className="text-sm text-gray-600">{item.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  if (isHR) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">HR Dashboard</h1>
          <p className="text-gray-600">Overview of candidate analytics and recruitment metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Users}
            title="Total Candidates"
            value={analyticsData.totalResumes}
            change="+12% this month"
            color="bg-blue-500"
          />
          <StatCard
            icon={FileText}
            title="Resumes Analyzed"
            value={analyticsData.totalResumes}
            change="+8% this week"
            color="bg-green-500"
          />
          <StatCard
            icon={Star}
            title="Average Score"
            value={`${analyticsData.averageScore}/100`}
            change="+5% improvement"
            color="bg-yellow-500"
          />
          <StatCard
            icon={Award}
            title="Top Performers"
            value="24"
            change="Score 80+"
            color="bg-purple-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Top Skills in Market"
            type="bar"
            data={analyticsData.topSkills.map(skill => ({
              label: skill.skill,
              value: skill.count
            }))}
          />
          <ChartCard
            title="Score Distribution"
            type="grid"
            data={analyticsData.scoreDistribution.map(dist => ({
              label: dist.range,
              value: dist.count
            }))}
          />
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Common Skill Gaps</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analyticsData.skillGaps.map((gap, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{gap.gap}</h4>
                  <span className="text-sm text-gray-600">{gap.frequency}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${gap.frequency}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Job Seeker Dashboard
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {currentUser?.name}!</h1>
        <p className="text-gray-600">Track your resume performance and skill development</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          icon={FileText}
          title="Resumes Analyzed"
          value="3"
          change="Latest: 85/100"
          color="bg-blue-500"
        />
        <StatCard
          icon={TrendingUp}
          title="Average Score"
          value="78/100"
          change="+15 pts improvement"
          color="bg-green-500"
        />
        <StatCard
          icon={Award}
          title="Skills Mastered"
          value="12"
          change="2 this month"
          color="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Resume Score</span>
                <span className="text-sm text-gray-600">85/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Skill Match</span>
                <span className="text-sm text-gray-600">78%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full transition-all duration-500" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Experience Relevance</span>
                <span className="text-sm text-gray-600">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full transition-all duration-500" style={{ width: '92%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Skills</h3>
          <div className="space-y-3">
            {['React.js', 'Node.js', 'MongoDB', 'TypeScript', 'Docker'].map((skill, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-900">{skill}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-green-600">High Demand</span>
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to improve your resume?</h3>
            <p className="text-gray-600">Upload a new version and get instant feedback</p>
          </div>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Analyze Resume
          </button>
        </div>
      </div>
    </div>
  );
}