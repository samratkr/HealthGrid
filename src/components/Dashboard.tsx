import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  UserPlus,
  Activity,
  TrendingUp,
  Calendar,
  Bed,
} from "lucide-react";

interface DashboardProps {
  userRole: string;
}

interface Stat {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
  bg: string;
}

interface ActivityItem {
  id: number;
  action: string;
  patient: string;
  time: string;
  type: "admission" | "discharge" | "lab" | "surgery" | string;
}

const Dashboard: React.FC<DashboardProps> = ({ userRole }) => {
  const stats: Stat[] = [
    {
      title: "Total Patients",
      value: "1,247",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "New Admissions",
      value: "23",
      icon: UserPlus,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Active Cases",
      value: "89",
      icon: Activity,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: "Available Beds",
      value: "45",
      icon: Bed,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  const recentActivities: ActivityItem[] = [
    {
      id: 1,
      action: "New patient admission",
      patient: "John Doe",
      time: "2 minutes ago",
      type: "admission",
    },
    {
      id: 2,
      action: "Discharge completed",
      patient: "Jane Smith",
      time: "15 minutes ago",
      type: "discharge",
    },
    {
      id: 3,
      action: "Lab report ready",
      patient: "Mike Johnson",
      time: "1 hour ago",
      type: "lab",
    },
    {
      id: 4,
      action: "Surgery scheduled",
      patient: "Sarah Wilson",
      time: "2 hours ago",
      type: "surgery",
    },
  ];

  const badgeClasses: Record<string, string> = {
    admission: "bg-green-100 text-green-800",
    discharge: "bg-blue-100 text-blue-800",
    lab: "bg-yellow-100 text-yellow-800",
    surgery: "bg-red-100 text-red-800",
    default: "bg-gray-100 text-gray-800",
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>
        <Badge className="bg-blue-100 text-blue-800">
          Welcome, {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(({ title, value, icon: Icon, color, bg }, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{title}</p>
                <p className="text-3xl font-bold text-gray-900">{value}</p>
              </div>
              <div className={`p-3 rounded-full ${bg}`}>
                <Icon className={`h-6 w-6 ${color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map(({ id, action, patient, time, type }) => (
                <div
                  key={id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{action}</p>
                    <p className="text-sm text-gray-600">Patient: {patient}</p>
                  </div>
                  <div className="text-right">
                    <Badge
                      className={badgeClasses[type] ?? badgeClasses.default}
                    >
                      {type}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  label: "New Admission",
                  desc: "Register new patient",
                  icon: UserPlus,
                  bg: "bg-blue-50 hover:bg-blue-100",
                  iconColor: "text-blue-600",
                },
                {
                  label: "Schedule Appointment",
                  desc: "Book OPD slot",
                  icon: Calendar,
                  bg: "bg-green-50 hover:bg-green-100",
                  iconColor: "text-green-600",
                },
                {
                  label: "Lab Reports",
                  desc: "View test results",
                  icon: Activity,
                  bg: "bg-purple-50 hover:bg-purple-100",
                  iconColor: "text-purple-600",
                },
                {
                  label: "Patient List",
                  desc: "Manage patients",
                  icon: Users,
                  bg: "bg-orange-50 hover:bg-orange-100",
                  iconColor: "text-orange-600",
                },
              ].map(({ label, desc, icon: Icon, bg, iconColor }, idx) => (
                <button
                  key={idx}
                  className={`p-4 rounded-lg transition-colors text-left ${bg}`}
                >
                  <Icon className={`h-6 w-6 mb-2 ${iconColor}`} />
                  <p className="font-medium text-gray-900">{label}</p>
                  <p className="text-sm text-gray-600">{desc}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
