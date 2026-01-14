import React from 'react';
import { Link } from 'react-router-dom';
import { Home, BookOpen, MessageSquare, UserCheck, Settings } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="h-full bg-white  w-64">
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Student Module</h2>
        <nav className="space-y-2">
          <Link to="/dashboard" className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded">
            <Home className="mr-2 h-5 w-5" />
            Dashboard
          </Link>
          <Link to="/sessions" className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded">
            <BookOpen className="mr-2 h-5 w-5" />
            Sessions
          </Link>
          <Link to="/messaging" className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded">
            <MessageSquare className="mr-2 h-5 w-5" />
            Messaging
          </Link>
          <Link to="/performance-tracking" className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded">
            <UserCheck className="mr-2 h-5 w-5" />
            Performance Tracking
          </Link>
          <Link to="/account-settings" className="flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded">
            <Settings className="mr-2 h-5 w-5" />
            Account Settings
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;