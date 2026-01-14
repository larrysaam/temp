import React, { useState } from 'react';
import DashboardNavbar from "../components/dashboard/DashboardNavbar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Paperclip, Send, Mic } from 'lucide-react';

const AIAssistant = () => {
  const [chatMessages, setChatMessages] = useState<{ type: 'user' | 'ai', text: string }[]>([]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setChatMessages([...chatMessages, { type: 'user', text: inputMessage }]);
      setInputMessage('');
      // Here you would typically call an API to get the AI response
      // For now, we'll just simulate an AI response
      setTimeout(() => {
        setChatMessages(prev => [...prev, { type: 'ai', text: "I'm sorry, I'm just a demo AI. I can't actually process your request." }]);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNavbar title={"AI Assistant"} />
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-6">AI Research Assistant</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="h-[calc(100vh-200px)] flex flex-col">
              <CardHeader>
                <CardTitle>Chat with AI</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow overflow-y-auto">
                {chatMessages.map((message, index) => (
                  <div key={index} className={`mb-4 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                    <span className={`inline-block p-2 rounded-lg ${message.type === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                      {message.text}
                    </span>
                  </div>
                ))}
              </CardContent>
              <div className="p-4 border-t">
                <div className="flex items-center space-x-2">
                  <Input 
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Type your message..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button onClick={handleSendMessage}><Send className="h-4 w-4" /></Button>
                  <Button variant="outline"><Paperclip className="h-4 w-4" /></Button>
                  <Button variant="outline"><Mic className="h-4 w-4" /></Button>
                </div>
              </div>
            </Card>
          </div>
          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>AI Assistant Features</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Research topic suggestions</li>
                  <li>Literature review assistance</li>
                  <li>Methodology guidance</li>
                  <li>Data analysis support</li>
                  <li>Citation and referencing help</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Recent Queries</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li>How to structure a literature review?</li>
                  <li>What are the best data analysis tools for qualitative research?</li>
                  <li>Can you suggest some research topics in machine learning?</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIAssistant;