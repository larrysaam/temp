import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Calendar } from "lucide-react";

const UpcomingSessions = () => {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calendar className="mr-2 h-5 w-5" />
          Your Upcoming Sessions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Expert Name</th>
              <th className="py-2">Topic</th>
              <th className="py-2">Date & Time</th>
              <th className="py-2">Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {/* Placeholder data */}
            <tr>
              <td className="py-2">Dr. Marta</td>
              <td className="py-2">Methodology Review</td>
              <td className="py-2">Aug 3, 10:00 AM</td>
              <td className="py-2">Confirmed</td>
              <td className="py-2 text-right">
                <Button variant="outline" size="sm">Join</Button>
              </td>
            </tr>
            <tr>
              <td className="py-2">Dr. Chen</td>
              <td className="py-2">Data Analysis</td>
              <td className="py-2">Aug 5, 2:00 PM</td>
              <td className="py-2">Confirmed</td>
              <td className="py-2 text-right">
                <Button variant="outline" size="sm">Join</Button>
              </td>
            </tr>
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
};

export default UpcomingSessions;
