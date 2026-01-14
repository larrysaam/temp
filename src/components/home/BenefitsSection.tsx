import { BookOpen, Globe, Zap, ShieldCheck, Cpu, Users } from "lucide-react";

const BenefitsSection = () => {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Why Should You Join ResearchWhoa?</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the benefits of being part of our global research community
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center p-6 border rounded-lg">
            <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Guidance</h3>
            <p className="text-gray-600">
              Access world-class researchers and get personalized guidance for your academic journey
            </p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Global Network</h3>
            <p className="text-gray-600">
              Connect with researchers and students from top universities worldwide
            </p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Results</h3>
            <p className="text-gray-600">
              Get quick responses and accelerate your research progress with expert insights
            </p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <ShieldCheck className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Verified Experts</h3>
            <p className="text-gray-600">
              All researchers are verified with academic credentials and proven track records
            </p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <Cpu className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Innovative Tools</h3>
            <p className="text-gray-600">
              Access cutting-edge research tools and collaborative workspaces
            </p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Collaborative Environment</h3>
            <p className="text-gray-600">
              Work together on research projects and build lasting academic relationships
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
