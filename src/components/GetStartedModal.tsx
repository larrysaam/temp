import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Button } from './ui/button';
import { X, GraduationCap, Users, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const GetStartedModal: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Dialog.Root>
    <Dialog.Trigger asChild>
      {children}
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
      <Dialog.Content className="fixed top-1/2 left-1/2 w-[90vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 bg-white p-8 rounded-lg shadow-2xl">
        <Dialog.Title className="text-3xl font-bold text-center mb-2">Join ResearchWhoa</Dialog.Title>
        <Dialog.Description className="text-gray-600 text-center mb-8">
          Choose how you'd like to get started
        </Dialog.Description>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/student-signup" className="block p-6 border rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex flex-col items-center text-center">
              <GraduationCap className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Student</h3>
              <p className="text-gray-600 mb-4">Get expert help and guidance for your research projects</p>
              <Button className="w-full">Join as Student</Button>
            </div>
          </Link>

          <Link to="/researcher-signup" className="block p-6 border rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex flex-col items-center text-center">
              <Users className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Researcher</h3>
              <p className="text-gray-600 mb-4">Share your expertise and earn additional income</p>
              <Button className="w-full">Join as Researcher</Button>
            </div>
          </Link>

          <Link to="/research-aid-signup" className="block p-6 border rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex flex-col items-center text-center">
              <Briefcase className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Research Aid</h3>
              <p className="text-gray-600 mb-4">Provide professional research assistance services</p>
              <Button className="w-full">Join as Research Aid</Button>
            </div>
          </Link>
        </div>

        <Dialog.Close asChild>
          <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
            <X className="h-6 w-6" />
          </button>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

export default GetStartedModal;
