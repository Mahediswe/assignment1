// components/EmergencyContact.js
import { useState, useEffect } from 'react';

const relationships = [
  "Parent",
  "Spouse",
  "Sibling",
  "Child",
  "Friend",
  "Other"
];

const EmergencyContact = ({ formData, updateFormData, nextStep, prevStep }) => {
  const [errors, setErrors] = useState({});
  const [age, setAge] = useState(null);

  useEffect(() => {
    // Calculate age from date of birth
    if (formData.dob) {
      const today = new Date();
      const birthDate = new Date(formData.dob);
      const calculatedAge = today.getFullYear() - birthDate.getFullYear();
      
      // Adjust if birthday hasn't occurred yet this year
      if (today.getMonth() < birthDate.getMonth() || 
          (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())) {
        setAge(calculatedAge - 1);
      } else {
        setAge(calculatedAge);
      }
    }
  }, [formData.dob]);

  const validate = () => {
    const newErrors = {};

    // Emergency Contact Name validation
    if (!formData.emergencyContactName.trim()) {
      newErrors.emergencyContactName = 'Emergency contact name is required';
    }

    // Relationship validation
    if (!formData.emergencyRelationship) {
      newErrors.emergencyRelationship = 'Relationship is required';
    }

    // Emergency Phone validation
    if (!formData.emergencyPhone.trim()) {
      newErrors.emergencyPhone = 'Emergency phone number is required';
    } else if (!/^\+[1-9]\d{1,14}$/.test(formData.emergencyPhone.replace(/[-()\s]/g, ''))) {
      newErrors.emergencyPhone = 'Please enter a valid international phone number';
    }

    // Guardian validation if under 21
    if (age !== null && age < 21) {
      if (!formData.guardianName.trim()) {
        newErrors.guardianName = 'Guardian name is required for employees under 21';
      }
      if (!formData.guardianPhone.trim()) {
        newErrors.guardianPhone = 'Guardian phone number is required for employees under 21';
      } else if (!/^\+[1-9]\d{1,14}$/.test(formData.guardianPhone.replace(/[-()\s]/g, ''))) {
        newErrors.guardianPhone = 'Please enter a valid international phone number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      nextStep();
    }
  };

  return (
    <div className='bg-gray-500 p-5'>
      <h2 className="text-xl font-semibold mb-4">Emergency Contact</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Emergency Contact Name *</label>
          <input
            type="text"
            value={formData.emergencyContactName}
            onChange={(e) => updateFormData('emergencyContactName', e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
          />
          {errors.emergencyContactName && <p className="text-red-500 text-sm">{errors.emergencyContactName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Relationship *</label>
          <select
            value={formData.emergencyRelationship}
            onChange={(e) => updateFormData('emergencyRelationship', e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
          >
            <option value="">Select Relationship</option>
            {relationships.map((relationship) => (
              <option key={relationship} value={relationship}>
                {relationship}
              </option>
            ))}
          </select>
          {errors.emergencyRelationship && <p className="text-red-500 text-sm">{errors.emergencyRelationship}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Emergency Phone Number *</label>
          <input
            type="tel"
            value={formData.emergencyPhone}
            onChange={(e) => updateFormData('emergencyPhone', e.target.value)}
            placeholder="+1-123-456-7890"
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
          />
          {errors.emergencyPhone && <p className="text-red-500 text-sm">{errors.emergencyPhone}</p>}
        </div>

        {age !== null && age < 21 && (
          <>
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Guardian Contact (Required for employees under 21)</h3>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">Guardian Name *</label>
                <input
                  type="text"
                  value={formData.guardianName}
                  onChange={(e) => updateFormData('guardianName', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
                />
                {errors.guardianName && <p className="text-red-500 text-sm">{errors.guardianName}</p>}
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">Guardian Phone Number *</label>
                <input
                  type="tel"
                  value={formData.guardianPhone}
                  onChange={(e) => updateFormData('guardianPhone', e.target.value)}
                  placeholder="+1-123-456-7890"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
                />
                {errors.guardianPhone && <p className="text-red-500 text-sm">{errors.guardianPhone}</p>}
              </div>
            </div>
          </>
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
          onClick={handleNext}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default EmergencyContact;