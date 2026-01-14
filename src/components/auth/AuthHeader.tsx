import React from 'react';

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
}

const AuthHeader: React.FC<AuthHeaderProps> = ({ title, subtitle }) => (
  <div className="text-center mb-6">
    <h1 className="text-3xl font-bold">{title}</h1>
    {subtitle && <p className="text-gray-600 mt-2">{subtitle}</p>}
  </div>
);

export default AuthHeader;
