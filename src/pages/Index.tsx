
import Navbar from "../components/Navbar";
import HomeFooter from "../components/home/HomeFooter";
import HeroSection from "../components/home/HeroSection";
import BenefitsSection from "../components/home/BenefitsSection";
import JoinSection from "../components/home/JoinSection";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <JoinSection />
        <BenefitsSection />
      </main>
      <HomeFooter />
    </div>
  );
};

export default Index;