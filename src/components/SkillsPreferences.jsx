// components/SkillsPreferences.js
import { useState, useEffect } from 'react';

const skillsByDepartment = {
  Engineering: [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'GraphQL', 'Docker',
    'CI/CD', 'Microservices', 'Unit Testing',
  ],
  Marketing: [
    'SEO', 'Content Writing', 'Google Ads', 'Social Media Marketing',
    'Email Marketing', 'Brand Management', 'Copywriting', 'Video Editing',
  ],
  Sales: [
    'CRM Software', 'Lead Generation', 'Cold Calling', 'Upselling',
    'Negotiation', 'Client Relationship Management', 'B2B Sales', 'Territory Management',
  ],
  HR: [
    'Recruitment', 'Onboarding', 'Conflict Resolution', 'Payroll Management',
    'Compliance', 'Employee Training', 'Performance Review',
  ],
  Finance: [
    'Budgeting', 'Financial Analysis', 'Accounting', 'Bookkeeping',
    'Payroll Processing', 'Tax Compliance', 'Expense Reporting', 'Cash Flow Management',
  ],
};

const SkillsPreferences = ({ formData, updateFormData, nextStep, prevStep }) => {
  const [errors, setErrors] = useState({});
  const [departmentSkills, setDepartmentSkills] = useState([]);
  const [managerApproval, setManagerApproval] = useState(false);

  useEffect(() => {
    // Set skills based on selected department
    if (formData.department && skillsByDepartment[formData.department]) {
      setDepartmentSkills(skillsByDepartment[formData.department]);
    } else {
      setDepartmentSkills([]);
    }
  }, [formData.department]);

  const validate = () => {
    const newErrors = {};

    // Skills validation - at least 3 required
    if (!formData.skills || formData.skills.length < 3) {
      newErrors.skills = 'Please select at least 3 skills';
    }

    // Experience validation for each selected skill
    if (formData.skills && formData.skills.length > 0) {
      formData.skills.forEach(skill => {
        if (!formData.skillExperiences || !formData.skillExperiences[skill]) {
          newErrors[`experience-${skill}`] = `Please specify experience for ${skill}`;
        }
      });
    }

    // Manager approval required if remote preference > 50%
    if (formData.remotePreference > 50 && !managerApproval) {
      newErrors.managerApproval = 'Manager approval is required for remote work preference above 50%';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      nextStep();
    }
  };

  const handleSkillChange = (skill) => {
    const updatedSkills = formData.skills.includes(skill)
      ? formData.skills.filter(s => s !== skill)
      : [...formData.skills, skill];
    
    updateFormData('skills', updatedSkills);
  };

  const handleExperienceChange = (skill, experience) => {
    const updatedExperiences = {
      ...formData.skillExperiences,
      [skill]: experience
    };
    updateFormData('skillExperiences', updatedExperiences);
  };

  return (
    <div className='bg-gray-500 p-5'>
      <h2 className="text-xl font-semibold mb-4">Skills & Preferences</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Primary Skills (Select at least 3) *
          </label>
          {formData.department ? (
            <div className="grid grid-cols-2 gap-2">
              {departmentSkills.map((skill) => (
                <label key={skill} className="inline-flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.skills.includes(skill)}
                    onChange={() => handleSkillChange(skill)}
                    className="form-checkbox"
                  />
                  <span className="ml-2">{skill}</span>
                </label>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">Please select a department in Job Details first</p>
          )}
          {errors.skills && <p className="text-red-500 text-sm">{errors.skills}</p>}
        </div>

        {formData.skills && formData.skills.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Experience for Selected Skills *
            </label>
            <div className="space-y-3">
              {formData.skills.map((skill) => (
                <div key={skill}>
                  <label className="block text-sm text-gray-700">{skill}</label>
                  <select
                    value={formData.skillExperiences[skill] || ''}
                    onChange={(e) => handleExperienceChange(skill, e.target.value)}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
                  >
                    <option value="">Select Experience</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5+">5+ years</option>
                  </select>
                  {errors[`experience-${skill}`] && (
                    <p className="text-red-500 text-sm">{errors[`experience-${skill}`]}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Preferred Working Hours
          </label>
          <div className="flex items-center space-x-2 mt-1">
            <input
              type="time"
              value={formData.workingHours.start}
              onChange={(e) => updateFormData('workingHours', {
                ...formData.workingHours,
                start: e.target.value
              })}
              className="border border-gray-300 rounded-md p-2 bg-black"
            />
            <span>to</span>
            <input
              type="time"
              value={formData.workingHours.end}
              onChange={(e) => updateFormData('workingHours', {
                ...formData.workingHours,
                end: e.target.value
              })}
              className="border border-gray-300 rounded-md p-2 bg-black"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Remote Work Preference: {formData.remotePreference}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={formData.remotePreference}
            onChange={(e) => updateFormData('remotePreference', parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>0% (Office)</span>
            <span>50% (Hybrid)</span>
            <span>100% (Remote)</span>
          </div>

          {formData.remotePreference > 50 && (
            <div className="mt-3">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  checked={managerApproval}
                  onChange={() => setManagerApproval(!managerApproval)}
                  className="form-checkbox"
                />
                <span className="ml-2">Manager Approved</span>
              </label>
              {errors.managerApproval && (
                <p className="text-red-500 text-sm">{errors.managerApproval}</p>
              )}
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Extra Notes (Optional)</label>
          <textarea
            value={formData.extraNotes}
            onChange={(e) => updateFormData('extraNotes', e.target.value)}
            maxLength="500"
            rows="3"
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
            placeholder="Any additional information you'd like to share..."
          />
          <p className="text-xs text-gray-500 text-right">
            {formData.extraNotes.length}/500 characters
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <button
          onClick={prevStep}
          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default SkillsPreferences;