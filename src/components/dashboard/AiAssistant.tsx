import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Mic } from "lucide-react";

const AiAssistant = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ask the Research AI</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Need help finding sources or refining your thesis topic?
        </p>
        <div className="relative">
          <Input placeholder="Search..." className="pr-10" />
          <Mic className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
        <Button className="w-full mt-4">Start Chat</Button>
      </CardContent>
    </Card>
  );
};

export default AiAssistant;
