import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Home,
  UserPlus,
  FileText,
  Users,
  Stethoscope,
  Receipt,
  Settings,
  Pill,
  FlaskConical,
  Activity,
  ClipboardList,
  Shield,
  ChevronLeft,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import logo from "@/assets/images/medicare_logo.webp";

const MENU_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Home,
    roles: ["admin", "doctor", "nurse", "receptionist"],
  },
  {
    id: "admission",
    label: "Admission Form",
    icon: UserPlus,
    roles: ["admin", "nurse", "receptionist"],
  },
  {
    id: "consent",
    label: "Consent Form",
    icon: Shield,
    roles: ["admin", "doctor", "nurse"],
  },
  {
    id: "discharge",
    label: "Discharge Form",
    icon: FileText,
    roles: ["admin", "doctor", "nurse"],
  },
  {
    id: "opd",
    label: "OPD Form",
    icon: ClipboardList,
    roles: ["admin", "doctor", "receptionist"],
  },
  {
    id: "patients",
    label: "Patient Management",
    icon: Users,
    roles: ["admin", "doctor", "nurse", "receptionist"],
  },
  {
    id: "doctors",
    label: "Doctor Management",
    icon: Stethoscope,
    roles: ["admin"],
  },
  {
    id: "billing",
    label: "Bill Generation",
    icon: Receipt,
    roles: ["admin", "receptionist"],
  },
  {
    id: "pathology",
    label: "Pathology",
    icon: FlaskConical,
    roles: ["admin", "doctor"],
  },
  {
    id: "medicine",
    label: "Medicine",
    icon: Pill,
    roles: ["admin", "doctor", "nurse"],
  },
  {
    id: "radiology",
    label: "Radiology",
    icon: Activity,
    roles: ["admin", "doctor"],
  },
  { id: "admin", label: "Admin Panel", icon: Settings, roles: ["admin"] },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: string;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar = ({
  activeTab,
  setActiveTab,
  userRole,
  isOpen,
  setIsOpen,
}: SidebarProps) => {
  const visibleItems = MENU_ITEMS.filter((item) =>
    item.roles.includes(userRole)
  );

  return (
    <TooltipProvider>
      <div
        className={cn(
          "bg-white shadow-lg flex flex-col transition-all duration-300 ease-in-out",
          isOpen ? "w-56" : "w-16"
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-400 flex items-center justify-between">
          {isOpen && (
            <div className="flex items-center space-x-2">
              <img
                src={logo}
                alt="MediCare Logo"
                className="w-8 h-8 object-contain rounded"
              />
              <span className="text-xl font-bold text-gray-800">MediCare</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="h-8 w-8 p-0"
            aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            <ChevronLeft
              className={cn(
                "h-4 w-4 transition-transform",
                !isOpen && "rotate-180"
              )}
            />
          </Button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <Button
                    variant={activeTab === item.id ? "default" : "ghost"}
                    aria-current={activeTab === item.id ? "page" : undefined}
                    className={cn(
                      "w-full justify-start h-12 transition-colors duration-200",
                      !isOpen && "px-2",
                      activeTab === item.id &&
                        "bg-blue-600 text-white hover:bg-blue-700"
                    )}
                    onClick={() => setActiveTab(item.id)}
                  >
                    <Icon className="h-5 w-5" />
                    {isOpen && (
                      <span
                        className={cn(
                          "ml-3 transition-opacity duration-200",
                          !isOpen && "opacity-0"
                        )}
                      >
                        {item.label}
                      </span>
                    )}
                  </Button>
                </TooltipTrigger>
                {!isOpen && (
                  <TooltipContent side="right">{item.label}</TooltipContent>
                )}
              </Tooltip>
            );
          })}
        </nav>
      </div>
    </TooltipProvider>
  );
};

export default Sidebar;
