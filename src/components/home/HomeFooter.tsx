import { Link } from "react-router-dom";

const HomeFooter = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold mb-4">For Clients</h3>
            <ul>
              <li><Link to="/how-it-works" className="text-gray-400 hover:text-white">How to Hire</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Talent Marketplace</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Project Catalog</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Hire an Agency</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">For Talent</h3>
            <ul>
              <li><Link to="/research-aids" className="text-gray-400 hover:text-white">How to Find Work</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Direct Contracts</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Find Freelance Jobs</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Resources</h3>
            <ul>
              <li><Link to="#" className="text-gray-400 hover:text-white">Help & Support</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Success Stories</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Reviews</Link></li>
              <li><Link to="/blogs" className="text-gray-400 hover:text-white">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Company</h3>
            <ul>
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white">Leadership</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 flex justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Scholarwhoa® Global Inc.</p>
          <div className="flex space-x-4">
            <Link to="#" className="hover:text-white">Terms of Service</Link>
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default HomeFooter;
