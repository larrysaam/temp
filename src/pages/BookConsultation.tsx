import BookingHeader from "../components/booking/BookingHeader";
import FilterPanel from "../components/booking/FilterPanel";
import ResearcherCard from "../components/booking/ResearcherCard";
import DashboardNavbar from "../components/dashboard/DashboardNavbar";

const BookConsultation = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNavbar title={"Book Consultation"}/>
      <main className="p-8">
        <BookingHeader />
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <FilterPanel />
          </div>
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {/* Placeholder for multiple researcher cards */}
              <ResearcherCard />
              <ResearcherCard />
              <ResearcherCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookConsultation;
