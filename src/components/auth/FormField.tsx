import React from 'react';

interface FormFieldProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({ label, type = 'text', value, onChange, placeholder, required = false }) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-300"
    />
  </div>
);

export default FormField;
