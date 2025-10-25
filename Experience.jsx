import React, { useState } from 'react';

function Experience({ user }) {
  const [experiences, setExperiences] = useState([
    { domain: 'Technology', subDomain: 'MERN Stack', experience: '' },
    { domain: '', subDomain: '', experience: '' }
  ]);

  const [linkedin, setLinkedin] = useState('linkedin.com/in/mrbean');
  const [resume, setResume] = useState('myresume.pdf');

  const handleExperienceChange = (index, field, value) => {
    const newExperiences = [...experiences];
    newExperiences[index][field] = value;
    setExperiences(newExperiences);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Work Experience</h2>
        <button className="text-purple-600 hover:text-purple-700">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
      </div>

      {experiences.map((exp, index) => (
        <div key={index} className="mb-6 pb-6 border-b border-gray-200 last:border-0">
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-600 mb-1">Domain</label>
            <input
              type="text"
              value={exp.domain}
              onChange={(e) => handleExperienceChange(index, 'domain', e.target.value)}
              placeholder="e.g. Technology"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Sub-domain</label>
              <input
                type="text"
                value={exp.subDomain}
                onChange={(e) => handleExperienceChange(index, 'subDomain', e.target.value)}
                placeholder="e.g. MERN Stack"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Experience</label>
              <select
                value={exp.experience}
                onChange={(e) => handleExperienceChange(index, 'experience', e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select an option</option>
                <option value="0-1">0-1 years</option>
                <option value="1-3">1-3 years</option>
                <option value="3-5">3-5 years</option>
                <option value="5+">5+ years</option>
              </select>
            </div>
          </div>
        </div>
      ))}

      {/* LinkedIn and Resume Section */}
      <div className="grid grid-cols-2 gap-6 mt-8">
        {/* LinkedIn */}
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900">LinkedIn</h3>
            <button className="text-purple-600 hover:text-purple-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Profile URL</label>
            <input
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="linkedin.com/in/mrbean"
              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Resume */}
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900">Resume</h3>
            <button className="text-purple-600 hover:text-purple-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-white border border-gray-200 rounded-lg">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <span className="flex-1 text-sm text-purple-600">{resume}</span>
            <a href="#" className="text-sm text-purple-600 hover:text-purple-700 font-medium">
              View
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
