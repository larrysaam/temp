import { Button } from "../ui/button";
import { Calendar, Upload } from "lucide-react";
import { Link } from "react-router-dom";

const WelcomeSection = () => {
  return (
    <div className="bg-blue-600 text-white p-8 rounded-lg mb-8">
      <h2 className="text-3xl font-bold">Hello, Larri 👋</h2>
      <p className="mt-2 text-blue-200">Welcome back! Let's power through your research today.</p>
      <p className="mt-1 text-sm text-blue-300">You have 2 upcoming sessions and 1 pending review this week.</p>
      <div className="mt-6 flex space-x-4">
        <Link to="/booking">
          <Button variant="secondary">
            <Calendar className="mr-2 h-4 w-4" />
            Book New Session
          </Button>
        </Link>
        <Button variant="outline" className="bg-transparent text-white border-blue-400 hover:bg-blue-700">
          <Upload className="mr-2 h-4 w-4" />
          Upload Thesis Document
        </Button>
      </div>
    </div>
  );
};

export default WelcomeSection;
