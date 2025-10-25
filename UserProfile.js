import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BasicInfo from './BasicInfo';
import EducationSkills from './EducationSkills';
import Experience from './Experience';

function UserProfile({ users }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find(u => u.id === parseInt(id));
  const [activeTab, setActiveTab] = useState('basic');

  if (!user) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-gray-600 mb-4">User not found</p>
          <button
            onClick={() => navigate('/')}
            className="text-purple-600 hover:text-purple-700"
          >
            Go back to user list
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        {/* User Header */}
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-16 h-16 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
            <div className="flex items-center space-x-2 mt-2">
              <p className="text-gray-600">{user.email}</p>
              <button className="text-gray-400 hover:text-gray-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
            <p className="text-gray-600 mt-1">{user.phone}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('basic')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors relative ${
                activeTab === 'basic'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Basic Info
              {activeTab === 'basic' && (
                <span className="absolute top-1 -right-3 w-2 h-2 bg-orange-500 rounded-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors relative ${
                activeTab === 'education'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Education & skills
              {activeTab === 'education' && (
                <span className="absolute top-1 -right-3 w-2 h-2 bg-orange-500 rounded-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors relative ${
                activeTab === 'experience'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Experience
              {activeTab === 'experience' && (
                <span className="absolute top-1 -right-3 w-2 h-2 bg-orange-500 rounded-full"></span>
              )}
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="fade-in">
          {activeTab === 'basic' && <BasicInfo user={user} />}
          {activeTab === 'education' && <EducationSkills user={user} />}
          {activeTab === 'experience' && <Experience user={user} />}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
