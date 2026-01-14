import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import GetStartedModal from "../GetStartedModal";

const JoinSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Join ResearchWhoa Today</h1>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Connect with top researchers, get expert guidance, and accelerate your research journey.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle>For Students</CardTitle>
              <CardDescription>Get expert help and guidance for your research projects</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/student-signup">
                <Button className="w-full">Join as Student</Button>
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>For Researchers</CardTitle>
              <CardDescription>Share your expertise and earn additional income</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/researcher-signup">
                <Button className="w-full">Join as Researcher</Button>
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>For Research Aids</CardTitle>
              <CardDescription>Provide professional research assistance</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/research-aid-signup">
                <Button className="w-full">Join as Research Aid</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
        <div className="flex flex-col items-center space-y-4">
          <GetStartedModal>
            <Button size="lg">Get Started</Button>
          </GetStartedModal>
          <Link to="/login" className="text-sm text-gray-600 hover:underline">
            Already have an account? Sign In
          </Link>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;
