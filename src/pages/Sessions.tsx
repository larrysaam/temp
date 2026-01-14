import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Calendar } from "lucide-react";
import DashboardNavbar from "../components/dashboard/DashboardNavbar";

const Sessions = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNavbar title={"Sessions"}/>
      <main className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold leading-tight text-gray-900">Your Research Sessions</h1>
          <p className="mt-1 text-sm text-gray-500">View your scheduled and completed consultations. Stay on top of your academic progress.</p>
        </div>

        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <Input placeholder="Search by researcher, topic, or date..." className="max-w-xs" />
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="w-[180px]">
                <Calendar className="mr-2 h-4 w-4" />
                Select Date
              </Button>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Field of Study" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="social-sciences">Social Sciences</SelectItem>
                  <SelectItem value="biology">Biology</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setActiveTab("upcoming")}
                      className={`${
                        activeTab === "upcoming"
                          ? "text-indigo-600 border-b-2 border-indigo-600"
                          : "text-gray-500 hover:text-gray-700"
                      } pb-2 font-medium text-sm`}
                    >
                      Upcoming Sessions
                    </button>
                    <button
                      onClick={() => setActiveTab("past")}
                      className={`${
                        activeTab === "past"
                          ? "text-indigo-600 border-b-2 border-indigo-600"
                          : "text-gray-500 hover:text-gray-700"
                      } pb-2 font-medium text-sm`}
                    >
                      Past Sessions
                    </button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {activeTab === "upcoming" && (
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 p-4 border rounded-lg">
                    <div>
                      <h3 className="font-bold">Dr. Fatima Njie</h3>
                      <p className="text-sm text-gray-600">Quantitative Research Methods</p>
                      <p className="text-sm">Session Topic: Survey Design Review</p>
                      <p className="text-sm font-semibold">Aug 5, 2:00 PM – 2:45 PM</p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Confirmed
                      </span>
                      <p className="text-sm text-gray-500 mt-2">2 attached files</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Button>🔗 Join Session</Button>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Reschedule</Button>
                        <Button variant="outline" size="sm">Cancel</Button>
                        <Button variant="outline" size="sm">Message Researcher</Button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "past" && (
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 p-4 border rounded-lg">
                    <div>
                      <h3 className="font-bold">Dr. Fatima Njie</h3>
                      <p className="text-sm text-gray-600">Quantitative Research Methods</p>
                      <p className="text-sm">Session Topic: Survey Design Review</p>
                      <p className="text-sm font-semibold">Aug 5, 2:00 PM – 2:45 PM</p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Completed
                      </span>
                      <div className="mt-2">
                        <a href="#" className="text-sm text-indigo-600 hover:underline">View Full Summary</a>
                      </div>
                      <div className="mt-2">
                        <a href="#" className="text-sm text-indigo-600 hover:underline">🎥 Watch/download</a>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1">
                        <span>⭐⭐⭐⭐☆</span>
                      </div>
                      <textarea placeholder="Optional feedback..." className="w-full p-2 border rounded-md"></textarea>
                      <Button size="sm">Submit Review</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button className="w-full">Book New Session</Button>
                  <Button variant="outline" className="w-full">View All Sessions</Button>
                  <Button variant="outline" className="w-full">Manage Notifications</Button>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Session Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p>Total Sessions: 15</p>
                  <p>Upcoming Sessions: 3</p>
                  <p>Completed Sessions: 12</p>
                  <p>Average Rating: 4.8/5</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Sessions;