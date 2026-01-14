import React from 'react';
import { Spinner } from './ui/spinner';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md' }) => (
  <div className="flex justify-center items-center">
    <Spinner size={size} />
  </div>
);

export default LoadingSpinner;
