'use client';

import { useState } from 'react';
import PersonalInfo from '@/components/PersonalInfo';
import JobDetails from '@/components/JobDetails';
import SkillsPreferences from '@/components/SkillsPreferences';
import EmergencyContact from '@/components/EmergencyContact';
import ReviewSubmit from '@/components/ReviewSubmit';

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    profilePicture: null,
    
    // Step 2: Job Details
    department: '',
    positionTitle: '',
    startDate: '',
    jobType: 'Full-time',
    salary: '',
    manager: '',
    
    // Step 3: Skills & Preferences
    skills: [],
    skillExperiences: {},
    workingHours: { start: '09:00', end: '17:00' },
    remotePreference: 0,
    extraNotes: '',
    
    // Step 4: Emergency Contact
    emergencyContactName: '',
    emergencyRelationship: '',
    emergencyPhone: '',
    guardianName: '',
    guardianPhone: '',
    
    // Step 5: Review & Submit
    confirmed: false
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const updateFormData = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6">Employee Onboarding</h1>
        
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {[1, 2, 3, 4, 5].map((stepNum) => (
              <div
                key={stepNum}
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step === stepNum
                    ? 'bg-blue-600 text-white'
                    : step > stepNum
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {stepNum}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs px-2">
            <span>Personal</span>
            <span>Job</span>
            <span>Skills</span>
            <span>Emergency</span>
            <span>Review</span>
          </div>
        </div>

        {/* Form Steps */}
        {step === 1 && (
          <PersonalInfo
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
          />
        )}
        {step === 2 && (
          <JobDetails
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}
        {step === 3 && (
          <SkillsPreferences
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}
        {step === 4 && (
          <EmergencyContact
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}
        {step === 5 && (
          <ReviewSubmit
            formData={formData}
            updateFormData={updateFormData}
            prevStep={prevStep}
          />
        )}
      </div>
    </div>
  );
}