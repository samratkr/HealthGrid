import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Bell, User, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  userRole: string;
  setUserRole: (role: string) => void;
  toggleSidebar: () => void;
}

const Header = ({ userRole, setUserRole, toggleSidebar }: HeaderProps) => {
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800";
      case "doctor":
        return "bg-green-100 text-green-800";
      case "nurse":
        return "bg-blue-100 text-blue-800";
      case "receptionist":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const roleColors: Record<string, string> = {
    admin: "bg-red-100 text-red-700 border-red-300",
    doctor: "bg-green-100 text-green-700 border-green-300",
    nurse: "bg-blue-100 text-blue-700 border-blue-300",
    receptionist: "bg-yellow-100 text-yellow-700 border-yellow-300",
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-400 px-6 py-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-semibold text-gray-800">
            Hospital Management System
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          <Select value={userRole} onValueChange={setUserRole}>
            <SelectTrigger
              className={cn(
                "rounded-full border text-sm font-medium transition-all",
                "px-5 py-1 h-8 min-w-[140px] gap-2",
                roleColors[userRole] ||
                  "bg-gray-100 text-gray-700 border-gray-300"
              )}
            >
              <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="doctor">Doctor</SelectItem>
              <SelectItem value="nurse">Nurse</SelectItem>
              <SelectItem value="receptionist">Receptionist</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="ghost" size="sm">
            <Bell className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="sm">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
