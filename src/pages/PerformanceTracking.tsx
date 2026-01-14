import React from "react";
import DashboardNavbar from "../components/dashboard/DashboardNavbar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Calendar } from "lucide-react";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

const PerformanceTracking = () => {
  // Sample data for demonstration
  const totalSessions = 12;
  const averageFeedback = 4.7;
  const documentsSubmitted = 5;
  const activeGoals = 3;

  const feedbackEntries = [
    { topic: "Thesis Proposal Review", expert: "Dr. N. Akinyi", date: "July 28, 2025", rating: "⭐⭐⭐⭐☆ (4.0)", feedback: "Good grasp of research objectives. Improve methodology clarity." },
    { topic: "Data Analysis", expert: "Dr. Fatima", date: "August 1, 2025", rating: "⭐⭐⭐⭐⭐ (5.0)", feedback: "Excellent work! Very detailed and insightful." },
  ];

  const goals = [
    { name: "Complete Literature Review", progress: "70%" },
    { name: "Master APA Referencing", progress: "40%" },
    { name: "Improve Presentation Skills", progress: "90%" },
  ];

  const achievements = ["🥇 First Consultation Completed", "🎓 5 Sessions Milestone", "🧠 AI Assistant Power User"];

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNavbar title={"Peformance Tracking"}/>
      <main className="p-8">
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            {/* Filter Panel Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Add filter components here */}
                <Input placeholder="Search..." className="mb-4" />
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">Date</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Total Sessions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">{totalSessions}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Average Feedback</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">{averageFeedback}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Documents Submitted</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">{documentsSubmitted}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Active Goals</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">{activeGoals}</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Recent Feedback</CardTitle>
              </CardHeader>
              <CardContent>
                {feedbackEntries.map((entry, index) => (
                  <div key={index} className="mb-4 p-4 border rounded-md">
                    <h3 className="font-semibold">{entry.topic}</h3>
                    <p className="text-sm text-gray-500">Expert: {entry.expert}</p>
                    <p className="text-sm text-gray-500">Date: {entry.date}</p>
                    <p>Rating: {entry.rating}</p>
                    <p>Feedback: {entry.feedback}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Goals</CardTitle>
              </CardHeader>
              <CardContent>
                {goals.map((goal, index) => (
                  <div key={index} className="mb-4">
                    <div className="flex justify-between items-center">
                      <p className="font-semibold">{goal.name}</p>
                      <p>{goal.progress}</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                      <div className="bg-green-500 h-2.5 rounded-full" style={{ width: goal.progress }}></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5">
                  {achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PerformanceTracking;