import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";

const StudentSignup = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl w-full bg-white p-8 rounded-lg shadow-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Join ResearchWhoa as a Student</h1>
          <p className="text-gray-600 mt-2">
            Get the Right Academic Support at Every Step of Your Research Journey. Connect with top scholars, get expert assistance, and elevate your thesis or dissertation.
          </p>
        </div>

        <form className="space-y-8">
          {/* Personal Details */}
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-6">Personal Details</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Input placeholder="Full Name" />
              <Input type="email" placeholder="Email Address" />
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
              <Select><SelectTrigger><SelectValue placeholder="Select university/institution" /></SelectTrigger><SelectContent>...</SelectContent></Select>
              <Select><SelectTrigger><SelectValue placeholder="Select field of study" /></SelectTrigger><SelectContent>...</SelectContent></Select>
              <Select><SelectTrigger><SelectValue placeholder="Select level of study" /></SelectTrigger><SelectContent>...</SelectContent></Select>
              <Select><SelectTrigger><SelectValue placeholder="Select sex" /></SelectTrigger><SelectContent>...</SelectContent></Select>
              <Input type="date" placeholder="mm/dd/yyyy" />
            </div>
          </div>

          {/* Academic Interest */}
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-6">Academic Interest</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Input placeholder="Enter your research topic" />
              <Select><SelectTrigger><SelectValue placeholder="Select stage of research" /></SelectTrigger><SelectContent>...</SelectContent></Select>
            </div>
          </div>

          {/* Create Your Account */}
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-6">Create Your Account</h2>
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
            <Button type="submit" size="lg" className="w-full max-w-md">Create My Student Account</Button>
            <Link to="/login" className="text-sm text-gray-600 hover:underline">
              Already have an account? Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentSignup;