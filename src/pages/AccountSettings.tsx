import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../components/ui/alert-dialog";
import { Checkbox } from "../components/ui/checkbox";
import {
  ShieldCheck,
  Bell,
  User,
  Lock,
  EyeOff,
  Eye,
  Link2,
  Power,
  CreditCard,
  Key, // Add this line
} from "lucide-react";

const AccountSettings = () => {
  const [activeTab, setActiveTab] = useState("Profile Information");
  const [showPassword, setShowPassword] = useState(false);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "Profile Information":
        return (
          <div>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>
              Manage your profile information.
            </CardDescription>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Full Name
                </Label>
                <Input id="name" value="John Doe" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value="john.doe@example.com"
                  className="col-span-3"
                  readOnly
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  Phone Number
                </Label>
                <Input id="phone" value="+15551234567" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="gender" className="text-right">
                  Gender
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="country" className="text-right">
                  Country
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usa">USA</SelectItem>
                    <SelectItem value="uk">UK</SelectItem>
                    <SelectItem value="canada">Canada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button>Update Profile</Button>
          </div>
        );
      case "Security":
        return (
          <div>
            <CardTitle>Security</CardTitle>
            <CardDescription>
              Manage your security settings.
            </CardDescription>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor="password" className="text-right">
                  Password
                </Label>
                {/* Password input with show/hide toggle */}
                <div className="col-span-2 relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value="password123"
                    className="w-full pr-10"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                    type="button"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor="newPassword" className="text-right">
                  New Password
                </Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="Enter new password"
                  className="col-span-2"
                />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor="confirmPassword" className="text-right">
                  Confirm New Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm new password"
                  className="col-span-2"
                />
              </div>
            </div>
            <Button>Update Password</Button>
          </div>
        );
      case "Notifications":
        return (
          <div>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Manage your notification preferences.
            </CardDescription>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="emailNotifications">Email Notifications</Label>
                <Switch id="emailNotifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="pushNotifications">Push Notifications</Label>
                <Switch id="pushNotifications" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="smsNotifications">SMS Notifications</Label>
                <Switch id="smsNotifications" />
              </div>
            </div>
            <Button>Update Notifications</Button>
          </div>
        );
      case "Privacy":
        return (
          <div>
            <CardTitle>Privacy</CardTitle>
            <CardDescription>
              Manage your privacy settings.
            </CardDescription>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="profileVisibility">Profile Visibility</Label>
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Public" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="friends">Friends</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center">
                <Checkbox id="terms" />
                <label
                  htmlFor="terms"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed ml-2"
                >
                  Allow search engines to index my profile
                </label>
              </div>
            </div>
            <Button>Update Privacy</Button>
          </div>
        );
      case "Connected Accounts":
        return (
          <div>
            <CardTitle>Connected Accounts</CardTitle>
            <CardDescription>
              Connect to your favorite third-party services.
            </CardDescription>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                  <Link
                    href="#"
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    Google
                  </Link>
                </div>
                <Button variant="outline">Connect</Button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                  <Link
                    href="#"
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    Facebook
                  </Link>
                </div>
                <Button variant="outline">Connect</Button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                  <Link
                    href="#"
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    Twitter
                  </Link>
                </div>
                <Button variant="outline">Connect</Button>
              </div>
            </div>
          </div>
        );
      case "Billing & Subscription":
        return (
          <div>
            <CardTitle>Billing & Subscription</CardTitle>
            <CardDescription>
              Manage your billing information and subscription.
            </CardDescription>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Current Plan</p>
                  <p className="text-sm text-muted-foreground">
                    Premium - $9.99/month
                  </p>
                </div>
                <Button variant="outline">Change Plan</Button>
              </div>
              <div>
                <p className="text-sm font-medium">Payment Method</p>
                <p className="text-sm text-muted-foreground">
                  Visa ending in 4242
                </p>
              </div>
              <Button>Update Payment Method</Button>
            </div>
          </div>
        );
      case "API Keys":
        return (
          <div>
            <CardTitle>API Keys</CardTitle>
          </div>
        );
      case "Danger Zone":
        return (
          <div>
            <CardTitle>Danger Zone</CardTitle>
            <CardDescription>
              Here you can manage sensitive actions.
            </CardDescription>
            <div className="grid gap-4 py-4">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    Delete Account
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently
                      delete your account and remove your data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <Button variant="destructive">
                <Power className="mr-2 h-4 w-4" />
                Log Out
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto py-10">
      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>
                Manage your account settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => handleTabClick("Profile Information")}
                >
                  <User className="mr-2 h-4 w-4" />
                  Profile Information
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => handleTabClick("Security")}
                >
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Security
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => handleTabClick("Notifications")}
                >
                  <Bell className="mr-2 h-4 w-4" />
                  Notifications
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => handleTabClick("Privacy")}
                >
                  <Lock className="mr-2 h-4 w-4" />
                  Privacy
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => handleTabClick("Connected Accounts")}
                >
                  <Link2 className="mr-2 h-4 w-4" />
                  Connected Accounts
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => handleTabClick("Billing & Subscription")}
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Billing & Subscription
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => handleTabClick("API Keys")}
                >
                  <Key className="mr-2 h-4 w-4" />
                  API Keys
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-destructive"
                  onClick={() => handleTabClick("Danger Zone")}
                >
                  <Power className="mr-2 h-4 w-4" />
                  Danger Zone
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-4">
          <Card>
            <CardHeader>
              {renderTabContent()}
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;