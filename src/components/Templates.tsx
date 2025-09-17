import React, { useState } from 'react';
import { Download, Eye, Star, User, Briefcase, GraduationCap } from 'lucide-react';

const templates = [
  {
    id: 1,
    name: 'Modern Professional',
    category: 'Professional',
    rating: 4.9,
    downloads: '12.5k',
    preview: 'Modern clean design with blue accents',
    features: ['ATS-friendly', 'Clean layout', 'Professional fonts'],
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=500&fit=crop&crop=top'
  },
  {
    id: 2,
    name: 'Tech Specialist',
    category: 'Technology',
    rating: 4.8,
    downloads: '8.2k',
    preview: 'Perfect for developers and tech professionals',
    features: ['Skills showcase', 'Project highlights', 'Tech-focused'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=top'
  },
  {
    id: 3,
    name: 'Creative Portfolio',
    category: 'Creative',
    rating: 4.7,
    downloads: '6.8k',
    preview: 'Showcase your creative work and achievements',
    features: ['Visual elements', 'Portfolio section', 'Creative layout'],
    image: 'https://images.unsplash.com/photo-1494790108755-2616c84c1b47?w=400&h=500&fit=crop&crop=top'
  },
  {
    id: 4,
    name: 'Executive Level',
    category: 'Executive',
    rating: 4.9,
    downloads: '5.1k',
    preview: 'Premium design for senior positions',
    features: ['Executive summary', 'Achievement focus', 'Premium look'],
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=top'
  },
  {
    id: 5,
    name: 'Fresh Graduate',
    category: 'Entry Level',
    rating: 4.6,
    downloads: '9.3k',
    preview: 'Perfect for new graduates and career starters',
    features: ['Education focus', 'Skills emphasis', 'Clean design'],
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&h=500&fit=crop&crop=top'
  },
  {
    id: 6,
    name: 'Minimalist Pro',
    category: 'Minimalist',
    rating: 4.8,
    downloads: '7.4k',
    preview: 'Clean and minimal design for any industry',
    features: ['Minimalist design', 'Easy to read', 'Versatile'],
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=top'
  }
];

const categories = ['All', 'Professional', 'Technology', 'Creative', 'Executive', 'Entry Level', 'Minimalist'];

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);

  const filteredTemplates = selectedCategory === 'All' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  const TemplateCard = ({ template }: { template: any }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={template.image}
          alt={template.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-3">
            <button
              onClick={() => setSelectedTemplate(template)}
              className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Download
            </button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{template.name}</h3>
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
            {template.category}
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-3">{template.preview}</p>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600 ml-1">{template.rating}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Download className="w-4 h-4 mr-1" />
            {template.downloads}
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {template.features.map((feature: string, index: number) => (
            <span
              key={index}
              className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Resume Templates</h1>
        <p className="text-gray-600">Choose from our collection of professional resume templates</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{selectedTemplate.name}</h2>
                  <p className="text-gray-600">{selectedTemplate.preview}</p>
                </div>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-8 mb-6">
                <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">John Smith</h3>
                    <p className="text-gray-600">Software Developer</p>
                    <p className="text-sm text-gray-500">john.smith@email.com | (555) 123-4567</p>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <User className="w-5 h-5 mr-2 text-blue-600" />
                        Professional Summary
                      </h4>
                      <p className="text-gray-700">Experienced software developer with 5+ years in full-stack development...</p>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <Briefcase className="w-5 h-5 mr-2 text-blue-600" />
                        Experience
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <h5 className="font-medium text-gray-900">Senior Developer - TechCorp</h5>
                          <p className="text-sm text-gray-600">2020 - Present</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <GraduationCap className="w-5 h-5 mr-2 text-blue-600" />
                        Education
                      </h4>
                      <div>
                        <h5 className="font-medium text-gray-900">BS Computer Science</h5>
                        <p className="text-sm text-gray-600">University of Technology</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}