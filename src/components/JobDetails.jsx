// components/JobDetails.js
import { useState, useEffect } from 'react';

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

const JobDetails = ({ formData, updateFormData, nextStep, prevStep }) => {
  const [errors, setErrors] = useState({});
  const [filteredManagers, setFilteredManagers] = useState([]);
  const [managerSearch, setManagerSearch] = useState('');

  useEffect(() => {
    // Filter managers based on selected department
    if (formData.department) {
      const filtered = mockManagers.filter(manager => 
        manager.department === formData.department
      );
      setFilteredManagers(filtered);
    } else {
      setFilteredManagers([]);
    }
  }, [formData.department]);

  const validate = () => {
    const newErrors = {};

    // Department validation
    if (!formData.department) {
      newErrors.department = 'Department is required';
    }

    // Position Title validation
    if (!formData.positionTitle.trim()) {
      newErrors.positionTitle = 'Position title is required';
    } else if (formData.positionTitle.trim().length < 3) {
      newErrors.positionTitle = 'Position title must be at least 3 characters';
    }

    // Start Date validation
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Reset time part for accurate comparison
      const startDate = new Date(formData.startDate);
      const ninetyDaysLater = new Date();
      ninetyDaysLater.setDate(today.getDate() + 90);

      if (startDate < today) {
        newErrors.startDate = 'Start date cannot be in the past';
      } else if (startDate > ninetyDaysLater) {
        newErrors.startDate = 'Start date cannot be more than 90 days in the future';
      }

      // HR/Finance weekend restriction
      if (['HR', 'Finance'].includes(formData.department)) {
        const dayOfWeek = startDate.getDay(); // 0 = Sunday, 5 = Friday, 6 = Saturday
        if (dayOfWeek === 5 || dayOfWeek === 6) {
          newErrors.startDate = 'Start date cannot be on a weekend for HR/Finance departments';
        }
      }
    }

    // Salary validation based on job type
    if (!formData.salary) {
      newErrors.salary = 'Salary expectation is required';
    } else {
      if (formData.jobType === 'Full-time') {
        const salary = parseInt(formData.salary);
        if (salary < 30000 || salary > 200000) {
          newErrors.salary = 'Full-time salary must be between $30,000 and $200,000';
        }
      } else if (formData.jobType === 'Contract') {
        const rate = parseInt(formData.salary);
        if (rate < 50 || rate > 150) {
          newErrors.salary = 'Contract hourly rate must be between $50 and $150';
        }
      }
    }

    // Manager validation
    if (!formData.manager) {
      newErrors.manager = 'Manager selection is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      nextStep();
    }
  };

  const handleJobTypeChange = (type) => {
    updateFormData('jobType', type);
    updateFormData('salary', ''); // Reset salary when job type changes
  };

  const filteredManagersBySearch = filteredManagers.filter(manager =>
    manager.name.toLowerCase().includes(managerSearch.toLowerCase())
  );

  return (
    <div className='bg-gray-500 p-5'>
      <h2 className="text-xl font-semibold mb-4">Job Details</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Department *</label>
          <select
            value={formData.department}
            onChange={(e) => updateFormData('department', e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
          >
            <option value="">Select Department</option>
            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
          </select>
          {errors.department && <p className="text-red-500 text-sm">{errors.department}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Position Title *</label>
          <input
            type="text"
            value={formData.positionTitle}
            onChange={(e) => updateFormData('positionTitle', e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2  bg-black"
          />
          {errors.positionTitle && <p className="text-red-500 text-sm">{errors.positionTitle}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Start Date *</label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) => updateFormData('startDate', e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
          />
          {errors.startDate && <p className="text-red-500 text-sm">{errors.startDate}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Job Type *</label>
          <div className="mt-2 space-x-4">
            {['Full-time', 'Part-time', 'Contract'].map((type) => (
              <label key={type} className="inline-flex items-center">
                <input
                  type="radio"
                  value={type}
                  checked={formData.jobType === type}
                  onChange={() => handleJobTypeChange(type)}
                  className="form-radio"
                />
                <span className="ml-2">{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            {formData.jobType === 'Contract' ? 'Hourly Rate ($)' : 'Annual Salary ($)'} *
          </label>
          <input
            type="number"
            value={formData.salary}
            onChange={(e) => updateFormData('salary', e.target.value)}
            min={formData.jobType === 'Contract' ? 50 : 30000}
            max={formData.jobType === 'Contract' ? 150 : 200000}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
          />
          {errors.salary && <p className="text-red-500 text-sm">{errors.salary}</p>}
          <p className="text-xs text-gray-500 mt-1">
            {formData.jobType === 'Contract' 
              ? 'Must be between $50 and $150 per hour'
              : 'Must be between $30,000 and $200,000 per year'}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Manager *</label>
          {formData.department ? (
            <>
              <input
                type="text"
                placeholder="Search managers..."
                value={managerSearch}
                onChange={(e) => setManagerSearch(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 mb-2 bg-black"
              />
              <select
                value={formData.manager}
                onChange={(e) => updateFormData('manager', e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 bg-black"
              >
                <option value="">Select Manager</option>
                {filteredManagersBySearch.map((manager) => (
                  <option key={manager.id} value={manager.id}>
                    {manager.name}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <p className="text-sm text-gray-500">Please select a department first</p>
          )}
          {errors.manager && <p className="text-red-500 text-sm">{errors.manager}</p>}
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

export default JobDetails;