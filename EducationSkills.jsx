import React, { useState } from 'react';

function EducationSkills({ user }) {
  const [education, setEducation] = useState({
    school: 'Lincoln College',
    degree: 'Bachelors in Technology',
    course: 'Computer science engineering',
    yearOfCompletion: '',
    grade: ''
  });

  const [skills, setSkills] = useState({
    skills: '',
    projects: ''
  });

  const handleEducationChange = (e) => {
    setEducation({
      ...education,
      [e.target.name]: e.target.value
    });
  };

  const handleSkillsChange = (e) => {
    setSkills({
      ...skills,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="space-y-8">
      {/* Education Details */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Education Details</h2>
          <button className="text-purple-600 hover:text-purple-700">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">School / College</label>
            <input
              type="text"
              name="school"
              value={education.school}
              onChange={handleEducationChange}
              placeholder="e.g. Lincoln College"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Highest degree or equivalent
            </label>
            <input
              type="text"
              name="degree"
              value={education.degree}
              onChange={handleEducationChange}
              placeholder="e.g. Bachelors in Technology"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Course</label>
            <input
              type="text"
              name="course"
              value={education.course}
              onChange={handleEducationChange}
              placeholder="e.g. Computer science engineering"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Year of completion
              </label>
              <select
                name="yearOfCompletion"
                value={education.yearOfCompletion}
                onChange={handleEducationChange}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">YYYY</option>
                {Array.from({ length: 20 }, (_, i) => 2025 - i).map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Grade</label>
              <input
                type="text"
                name="grade"
                value={education.grade}
                onChange={handleEducationChange}
                placeholder="Enter here"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Skills & Projects */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Skills & Projects</h2>
          <button className="text-purple-600 hover:text-purple-700">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Skills</label>
            <textarea
              name="skills"
              value={skills.skills}
              onChange={handleSkillsChange}
              placeholder="Enter here"
              rows="4"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Projects</label>
            <textarea
              name="projects"
              value={skills.projects}
              onChange={handleSkillsChange}
              placeholder="Enter here"
              rows="4"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default EducationSkills;
