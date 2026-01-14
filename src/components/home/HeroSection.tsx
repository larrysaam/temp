const HeroSection = () => {
  return (
    <section className="bg-white">
      <div className="grid md:grid-cols-2">
        <div className="bg-blue-900 text-white p-12 flex flex-col justify-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Connect with Research Experts Worldwide
          </h1>
          <p className="text-lg text-blue-200">
            Get personalized guidance for your research projects and accelerate your academic success.
          </p>
        </div>
        <div className="bg-gray-200 h-96 md:h-auto"></div>
      </div>
    </section>
  );
};

export default HeroSection;
