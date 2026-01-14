import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { LineChart } from "lucide-react";

const PerformanceTracker = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <LineChart className="mr-2 h-5 w-5" />
          Thesis Progress
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Placeholder for graph */}
        <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Performance Graph</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceTracker;
