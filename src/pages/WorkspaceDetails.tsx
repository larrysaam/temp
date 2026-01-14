import React from 'react';
import { useParams } from 'react-router-dom';

const WorkspaceDetails: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Workspace Details</h1>
      <p>Project ID: {projectId}</p>
    </div>
  );
};

export default WorkspaceDetails;