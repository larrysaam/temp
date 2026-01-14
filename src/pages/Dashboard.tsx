import DashboardNavbar from "../components/dashboard/DashboardNavbar";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import QuickStats from "../components/dashboard/QuickStats";
import AiAssistant from "../components/dashboard/AiAssistant";
import UpcomingSessions from "../components/dashboard/UpcomingSessions";
import RecentActivity from "../components/dashboard/RecentActivity";
import PerformanceTracker from "../components/dashboard/PerformanceTracker";
import ResearchTips from "../components/dashboard/ResearchTips";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNavbar title={"Dashboard"}/>
      <main className="p-8">
        <WelcomeSection />
        <QuickStats />
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <UpcomingSessions />
            <PerformanceTracker />
          </div>
          <div className="lg:col-span-1 space-y-8">
            <AiAssistant />
            <RecentActivity />
            <ResearchTips />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;