import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Stethoscope,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  Calendar,
} from "lucide-react";

const DoctorManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [doctors] = useState([
    {
      id: "D001",
      name: "Dr. Sarah Johnson",
      specialization: "Cardiology",
      phone: "+1-234-567-9001",
      email: "sarah.johnson@hospital.com",
      status: "Available",
      experience: "15 years",
      schedule: "Mon-Fri 9AM-5PM",
    },
    {
      id: "D002",
      name: "Dr. Michael Chen",
      specialization: "Orthopedics",
      phone: "+1-234-567-9002",
      email: "michael.chen@hospital.com",
      status: "Busy",
      experience: "12 years",
      schedule: "Tue-Sat 10AM-6PM",
    },
    {
      id: "D003",
      name: "Dr. Emily Rodriguez",
      specialization: "Pediatrics",
      phone: "+1-234-567-9003",
      email: "emily.rodriguez@hospital.com",
      status: "Available",
      experience: "8 years",
      schedule: "Mon-Thu 8AM-4PM",
    },
    {
      id: "D004",
      name: "Dr. James Wilson",
      specialization: "General Surgery",
      phone: "+1-234-567-9004",
      email: "james.wilson@hospital.com",
      status: "On Leave",
      experience: "20 years",
      schedule: "Currently unavailable",
    },
  ]);

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-800";
      case "Busy":
        return "bg-orange-100 text-orange-800";
      case "On Leave":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Stethoscope className="h-6 w-6 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-800">
            Doctor Management
          </h2>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="h-4 w-4 mr-2" />
          Add New Doctor
        </Button>
      </div>

      <Card>
        <CardHeader className="px-6 py-4">
          <div className="flex items-center justify-between">
            <CardTitle>Doctor List</CardTitle>
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search doctors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100">
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Doctor ID
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Name
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Specialization
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Phone
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Email
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Experience
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Status
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDoctors.map((doctor) => (
                  <tr
                    key={doctor.id}
                    className="border-b border-gray-200 hover:bg-gray-50 text-sm"
                  >
                    <td className="px-2 py-4 font-medium text-blue-600 whitespace-nowrap">
                      {doctor.id}
                    </td>
                    <td className="px-2 py-4 font-medium whitespace-nowrap">
                      {doctor.name}
                    </td>
                    <td className="px-2 py-4">{doctor.specialization}</td>
                    <td className="px-2 py-4">{doctor.phone}</td>
                    <td className="px-2 py-4 text-blue-600">{doctor.email}</td>
                    <td className="px-2 py-4">{doctor.experience}</td>
                    <td className="px-2 py-4">
                      <Badge className={getStatusBadge(doctor.status)}>
                        {doctor.status}
                      </Badge>
                    </td>
                    <td className="px-2 py-4">
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                        >
                          <Calendar className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No doctors found matching your search criteria.
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Doctors
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {doctors.length}
                </p>
              </div>
              <Stethoscope className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Available</p>
                <p className="text-2xl font-bold text-green-600">
                  {doctors.filter((d) => d.status === "Available").length}
                </p>
              </div>
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                <div className="h-4 w-4 bg-green-600 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Busy</p>
                <p className="text-2xl font-bold text-orange-600">
                  {doctors.filter((d) => d.status === "Busy").length}
                </p>
              </div>
              <div className="h-8 w-8 bg-orange-100 rounded-full flex items-center justify-center">
                <div className="h-4 w-4 bg-orange-600 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">On Leave</p>
                <p className="text-2xl font-bold text-gray-600">
                  {doctors.filter((d) => d.status === "On Leave").length}
                </p>
              </div>
              <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                <div className="h-4 w-4 bg-gray-600 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DoctorManagement;
