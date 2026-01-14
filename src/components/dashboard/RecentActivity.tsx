import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Pin } from "lucide-react";

const RecentActivity = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Pin className="mr-2 h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm text-muted-foreground">
          <li>You uploaded Chapter 3 - Methodology – Jul 30, 3:42 PM</li>
          <li>Session booked with Dr. Marta – Jul 29, 10:14 AM</li>
          <li>AI Summary generated for consultation – Jul 28, 9:06 AM</li>
        </ul>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
