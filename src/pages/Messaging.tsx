import React, { useState } from 'react';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Bell, Settings, Paperclip, Calendar, AlertCircle, User, Smile, Send } from 'lucide-react';
import ResearchWhoaLogo from '@/components/ResearchWhoaLogo';

const Messaging = () => {
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');

  const threads = [
    { id: '1', name: 'Dr. Anne Okafor', lastMessage: 'Lets review your progress...', timestamp: '2h ago', status: 'online' },
    { id: '2', name: 'AI Assistant', lastMessage: 'How can I help you today?', timestamp: '1d ago', status: 'online' },
    // Add more threads as needed
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <ResearchWhoaLogo />
          <h1 className="text-xl font-bold">Messages & Communication</h1>
        </div>
        <div className="flex items-center space-x-4">
          <Bell className="h-5 w-5" />
          <Avatar>
            <AvatarImage src="/avatar.png" />
            <AvatarFallback>US</AvatarFallback>
          </Avatar>
          <Settings className="h-5 w-5" />
        </div>
      </header>

      <main className="p-8">
        <h2 className="text-2xl font-bold mb-2">Stay Connected & Collaborate</h2>
        <p className="text-gray-600 mb-6">Communicate with your supervisor, assistants, and collaborators—all in one place.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="md:col-span-1">
            <CardHeader>
              <Input placeholder="Search contacts or messages..." />
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2 mb-4">
                {['All', 'Supervisors', 'Assistants', 'AI Chat'].map((filter) => (
                  <Button key={filter} variant="outline" size="sm">{filter}</Button>
                ))}
              </div>
              <div className="space-y-4">
                {threads.map((thread) => (
                  <div 
                    key={thread.id} 
                    className={`flex items-center space-x-3 p-2 rounded-lg cursor-pointer ${selectedThread === thread.id ? 'bg-blue-100' : 'hover:bg-gray-100'}`}
                    onClick={() => setSelectedThread(thread.id)}
                  >
                    <Avatar>
                      <AvatarFallback>{thread.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-semibold">{thread.name}</p>
                      <p className="text-sm text-gray-500">{thread.lastMessage}</p>
                    </div>
                    <div className="text-xs text-gray-400">
                      <p>{thread.timestamp}</p>
                      <p>{thread.status === 'online' ? '🟢 Online' : '⚪ Offline'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            {selectedThread ? (
              <>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback>{threads.find(t => t.id === selectedThread)?.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle>{threads.find(t => t.id === selectedThread)?.name}</CardTitle>
                      <p className="text-sm text-gray-500">Online</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="icon"><Paperclip className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon"><Calendar className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon"><AlertCircle className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon"><User className="h-4 w-4" /></Button>
                  </div>
                </CardHeader>
                <CardContent className="h-[calc(100vh-400px)] flex flex-col justify-end">
                  <div className="overflow-y-auto mb-4">
                    {/* Message bubbles would go here */}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Input 
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Write a message..."
                    />
                    <Button variant="outline" size="icon"><Smile className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon"><Paperclip className="h-4 w-4" /></Button>
                    <Button><Send className="h-4 w-4" /></Button>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="h-full flex flex-col items-center justify-center text-center">
                <Send className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Start a New Conversation</h3>
                <p className="text-gray-500">Select a contact to begin messaging or search for someone.</p>
              </CardContent>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Messaging;