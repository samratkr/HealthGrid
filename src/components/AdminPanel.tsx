import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  UserPlus,
  Settings,
  Shield,
  Activity,
  Database,
} from "lucide-react";

const AdminPanel = () => {
  const [activeSection, setActiveSection] = useState("users");

  const renderUserManagement = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-blue-600" />
          <span>User Management</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">System Users</h3>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <UserPlus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Dr. Sarah Johnson",
              "Nurse Mary Smith",
              "Admin John Doe",
              "Receptionist Lisa Brown",
            ].map((user, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{user}</p>
                    <Badge
                      className={
                        index === 0
                          ? "bg-green-100 text-green-800"
                          : index === 1
                          ? "bg-blue-100 text-blue-800"
                          : index === 2
                          ? "bg-red-100 text-red-800"
                          : "bg-purple-100 text-purple-800"
                      }
                    >
                      {index === 0
                        ? "Doctor"
                        : index === 1
                        ? "Nurse"
                        : index === 2
                        ? "Admin"
                        : "Receptionist"}
                    </Badge>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderSystemSettings = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Settings className="h-5 w-5 text-blue-600" />
          <span>System Settings</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="hospitalName">Hospital Name</Label>
              <Input id="hospitalName" defaultValue="City General Hospital" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hospitalAddress">Hospital Address</Label>
              <Input
                id="hospitalAddress"
                defaultValue="123 Medical Center Dr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactNumber">Contact Number</Label>
              <Input id="contactNumber" defaultValue="+1 (555) 123-4567" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyNumber">Emergency Number</Label>
              <Input id="emergencyNumber" defaultValue="+1 (555) 911-0000" />
            </div>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            Save Settings
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderSystemStats = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold">24</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <Activity className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Active Sessions
              </p>
              <p className="text-2xl font-bold">12</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <Database className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Database Size</p>
              <p className="text-2xl font-bold">2.4GB</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <Shield className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Security Level
              </p>
              <p className="text-2xl font-bold">High</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Shield className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
      </div>

      {renderSystemStats()}

      <div className="flex space-x-4 mb-6">
        <Button
          variant={activeSection === "users" ? "default" : "outline"}
          onClick={() => setActiveSection("users")}
        >
          User Management
        </Button>
        <Button
          variant={activeSection === "settings" ? "default" : "outline"}
          onClick={() => setActiveSection("settings")}
        >
          System Settings
        </Button>
      </div>

      {activeSection === "users" && renderUserManagement()}
      {activeSection === "settings" && renderSystemSettings()}
    </div>
  );
};

export default AdminPanel;
