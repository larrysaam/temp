import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Bell, Globe } from "lucide-react";
import ResearchWhoaLogo from "../ResearchWhoaLogo";

const DashboardNavbar = ({title}) => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <ResearchWhoaLogo />
            </Link>
            <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Globe className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            {/* Profile Dropdown Placeholder */}
            <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
