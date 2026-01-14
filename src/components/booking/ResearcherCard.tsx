import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Star } from "lucide-react";

const ResearcherCard = () => {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          <div className="w-24 h-24 bg-gray-200 rounded-lg"></div>
          <div className="flex-1">
            <h3 className="font-bold text-lg">Dr. Isabelle Nguem</h3>
            <p className="text-sm text-muted-foreground">Educational Psychology</p>
            <div className="flex items-center space-x-1 mt-1">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-bold">4.7</span>
              <span className="text-sm text-muted-foreground">(34 reviews)</span>
            </div>
          </div>
        </div>
        <p className="text-sm mt-4">Expert in learning science and thesis writing with 12+ years of experience.</p>
        <div className="mt-4 flex justify-between items-center">
          <div>
            <p className="font-bold">€25 / <span className="font-normal text-muted-foreground">45 minutes</span></p>
            <p className="text-sm text-green-600">Next available: Aug 3, 10:00 AM</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">View Profile</Button>
            <Button size="sm">Book Now</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResearcherCard;
