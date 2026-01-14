import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import GetStartedModal from "./GetStartedModal";
import ResearchWhoaLogo from "./ResearchWhoaLogo";
import { Search } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-8">
            <Link to="/">
              <ResearchWhoaLogo showText={true} />
            </Link>
            
          </div>

          <div className="flex items-center space-x-4">
            <Search className="h-6 w-6 text-gray-500" />
            <Link to="/login">
              <Button variant="ghost">Log In</Button>
            </Link>
            <GetStartedModal>
              <Button>Sign Up</Button>
            </GetStartedModal>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
