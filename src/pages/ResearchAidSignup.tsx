import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { ShieldCheck } from "lucide-react";

const ResearchAidSignup = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl w-full bg-white p-8 rounded-lg shadow-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Join ResearchWhoa as a Research Aid</h1>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Give Students the Right Academic Support at Every Step of their Research Journey. Connect with scholars, get expert assistance, and elevate their thesis or dissertation.
          </p>
          <div className="inline-flex items-center bg-green-100 text-green-800 text-sm font-medium mt-4 px-3 py-1 rounded-full">
            <ShieldCheck className="h-4 w-4 mr-2" />
            Secure registration with data protection
          </div>
        </div>

        <form className="space-y-8">
          {/* Personal Details */}
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-6">Personal Details</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Input placeholder="Full Name" />
              <Input type="email" placeholder="Email Address (Institutional Email Address Preferred)" />
              <Select defaultValue="+237">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="+237">+237 (Cameroon)</SelectItem>
                  <SelectItem value="+1">+1 (USA)</SelectItem>
                  <SelectItem value="+44">+44 (UK)</SelectItem>
                </SelectContent>
              </Select>
              <Input placeholder="Phone Number" />
              <Select><SelectTrigger><SelectValue placeholder="Select country" /></SelectTrigger><SelectContent>...</SelectContent></Select>
              <Select><SelectTrigger><SelectValue placeholder="Select university/institution/research organisation" /></SelectTrigger><SelectContent>...</SelectContent></Select>
              <Input placeholder="Enter your field(s) of expertise" />
              <Select><SelectTrigger><SelectValue placeholder="Select highest level of education" /></SelectTrigger><SelectContent>...</SelectContent></Select>
              <Select><SelectTrigger><SelectValue placeholder="Select sex" /></SelectTrigger><SelectContent>...</SelectContent></Select>
              <Input type="date" placeholder="mm/dd/yyyy" />
            </div>
          </div>

          {/* Research Profile */}
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Research Profile</h2>
            <p className="text-sm text-gray-500 mb-6">This will help us verify your status</p>
            <div className="grid md:grid-cols-2 gap-6">
              <Input placeholder="LinkedIn Profile (https://linkedin.com/in/yourprofile)" />
              <Input placeholder="ResearchGate (https://researchgate.net/profile/yourprofile)" />
              <Input placeholder="Academia.edu (https://institution.academia.edu/yourprofile)" />
              <Input placeholder="ORCID iD (0000-0000-0000-0000)" />
              <Select><SelectTrigger><SelectValue placeholder="Select preferred language" /></SelectTrigger><SelectContent>...</SelectContent></Select>
            </div>
          </div>

          {/* Create Your Account */}
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-6">Create an Account</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Input type="password" placeholder="Password" />
              <Input type="password" placeholder="Confirm Password" />
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox id="terms" />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the <Link to="#" className="text-blue-600 hover:underline">Terms of Service and Privacy Policy</Link>
              </label>
            </div>
            <Button type="submit" size="lg" className="w-full max-w-md">Create My Research Aid Account</Button>
            <Link to="/login" className="text-sm text-gray-600 hover:underline">
              Already have an account? Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResearchAidSignup;