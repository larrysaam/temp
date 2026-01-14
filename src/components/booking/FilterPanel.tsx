import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Button } from "../ui/button";

const FilterPanel = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Input placeholder="Search by name, topic, or keyword..." />
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Category / Field of Study</label>
          <Select><SelectTrigger><SelectValue placeholder="Select field" /></SelectTrigger><SelectContent>...</SelectContent></Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Price Range</label>
          <div className="flex items-center space-x-2">
            <Input type="number" placeholder="€5" />
            <span>-</span>
            <Input type="number" placeholder="€100" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Availability</label>
          <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" size="sm">Today</Button>
            <Button variant="outline" size="sm">Tomorrow</Button>
            <Button variant="outline" size="sm">This Week</Button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Language</label>
          <Select><SelectTrigger><SelectValue placeholder="Select language" /></SelectTrigger><SelectContent>...</SelectContent></Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Rating</label>
          {/* Placeholder for star rating */}
          <div className="flex items-center space-x-1">...</div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Sort by</label>
          <Select><SelectTrigger><SelectValue placeholder="Best Rated" /></SelectTrigger><SelectContent>...</SelectContent></Select>
        </div>

      </CardContent>
    </Card>
  );
};

export default FilterPanel;
