// components/ReviewSubmit.js
import { useState } from 'react';

const mockManagers = [
  { id: 'ENG001', name: 'Alice Johnson', department: 'Engineering' },
  { id: 'ENG002', name: 'Tanvir Ahamed', department: 'Engineering' },
  { id: 'ENG003', name: 'Lisa Wong', department: 'Engineering' },
  { id: 'MKT001', name: 'Sarah Kim', department: 'Marketing' },
  { id: 'MKT002', name: 'John Patel', department: 'Marketing' },
  { id: 'MKT003', name: 'Nina Roy', department: 'Marketing' },
  { id: 'SAL001', name: 'David Lee', department: 'Sales' },
  { id: 'SAL002', name: 'Maria Gomez', department: 'Sales' },
  { id: 'SAL003', name: 'Rahul Sinha', department: 'Sales' },
  { id: 'HR001', name: 'Emma Brown', department: 'HR' },
  { id: 'HR002', name: 'Hasan Chowdhury', department: 'HR' },
  { id: 'FIN001', name: 'Olivia Green', department: 'Finance' },
  { id: 'FIN002', name: 'Jake Turner', department: 'Finance' },
  { id: 'FIN003', name: 'Nadia Rahman', department: 'Finance' },
];

const ReviewSubmit = ({ formData, updateFormData, prevStep }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);

  const getManagerName = (managerId) => {
    const manager = mockManagers.find(m => m.id === managerId);
    return manager ? manager.name : 'Not selected';
  };

  const handleSubmit = async () => {
    if (!formData.confirmed) {
      setSubmissionError('Please confirm that all information is correct');
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      // Here you would typically send the data to your backend
      console.log('Form data submitted:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('Form submitted successfully!');
      // Reset form or redirect to success page
    } catch (error) {
      setSubmissionError('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Review & Submit</h2>
      
      <div className="space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Personal Information</h3>
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Full Name</p>
                <p className="text-sm text-gray-900">{formData.fullName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Email</p>
                <p className="text-sm text-gray-900">{formData.email || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Phone</p>
                <p className="text-sm text-gray-900">{formData.phone || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Date of Birth</p>
                <p className="text-sm text-gray-900">{formData.dob || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Profile Picture</p>
                <p className="text-sm text-gray-900">
                  {formData.profilePicture ? 'Uploaded' : 'Not provided'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Job Details */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Job Details</h3>
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Department</p>
                <p className="text-sm text-gray-900">{formData.department || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Position Title</p>
                <p className="text-sm text-gray-900">{formData.positionTitle || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Start Date</p>
                <p className="text-sm text-gray-900">{formData.startDate || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Job Type</p>
                <p className="text-sm text-gray-900">{formData.jobType || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">
                  {formData.jobType === 'Contract' ? 'Hourly Rate' : 'Annual Salary'}
                </p>
                <p className="text-sm text-gray-900">
                  {formData.salary ? `$${formData.salary}` : 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Manager</p>
                <p className="text-sm text-gray-900">{getManagerName(formData.manager)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills & Preferences */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Skills & Preferences</h3>
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <p className="text-sm font-medium text-gray-700">Skills</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {formData.skills && formData.skills.length > 0 ? (
                    formData.skills.map((skill) => (
                      <span key={skill} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {skill}
                        {formData.skillExperiences && formData.skillExperiences[skill] && (
                          <span className="ml-1">({formData.skillExperiences[skill]})</span>
                        )}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">No skills selected</p>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Working Hours</p>
                <p className="text-sm text-gray-900">
                  {formData.workingHours.start} to {formData.workingHours.end}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Remote Work Preference</p>
                <p className="text-sm text-gray-900">{formData.remotePreference}%</p>
              </div>
              {formData.extraNotes && (
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-700">Extra Notes</p>
                  <p className="text-sm text-gray-900">{formData.extraNotes}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Emergency Contact</h3>
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Contact Name</p>
                <p className="text-sm text-gray-900">{formData.emergencyContactName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Relationship</p>
                <p className="text-sm text-gray-900">{formData.emergencyRelationship || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Phone</p>
                <p className="text-sm text-gray-900">{formData.emergencyPhone || 'Not provided'}</p>
              </div>
              {formData.guardianName && (
                <>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Guardian Name</p>
                    <p className="text-sm text-gray-900">{formData.guardianName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Guardian Phone</p>
                    <p className="text-sm text-gray-900">{formData.guardianPhone}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Confirmation */}
        <div>
          <label className="inline-flex items-center">
            <input
              type="checkbox"
              checked={formData.confirmed}
              onChange={(e) => updateFormData('confirmed', e.target.checked)}
              className="form-checkbox"
            />
            <span className="ml-2">I confirm all information is correct</span>
          </label>
        </div>

        {submissionError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {submissionError}
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-between">
        <button
          onClick={prevStep}
          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || !formData.confirmed}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </div>
  );
};

export default ReviewSubmit;