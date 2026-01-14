import { Link } from "react-router-dom";

const BookingHeader = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">Book a Consultation</h1>
      <p className="text-gray-600 mt-1">Find and connect with qualified researchers for personalized academic support.</p>
      <div className="text-sm text-gray-500 mt-4">
        <Link to="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <span className="mx-2">/</span>
        <span>Book Consultation</span>
      </div>
    </div>
  );
};

export default BookingHeader;
