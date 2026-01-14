import React from 'react';
import { useParams } from 'react-router-dom';

const ResearcherProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Researcher Profile</h1>
      <p>Viewing profile for researcher ID: {id}</p>
    </div>
  );
};

export default ResearcherProfile;