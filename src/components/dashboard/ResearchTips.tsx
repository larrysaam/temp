import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Megaphone } from "lucide-react";

const ResearchTips = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Megaphone className="mr-2 h-5 w-5" />
          Research Tips
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
          <li>Write clear objectives to strengthen your thesis.</li>
          <li>Always record your sessions for review.</li>
          <li>Submit documents 24h before consultation.</li>
        </ul>
      </CardContent>
    </Card>
  );
};

export default ResearchTips;
