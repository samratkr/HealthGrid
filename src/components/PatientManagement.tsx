import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Users, Search, Plus, Eye, Edit, Trash2 } from "lucide-react";

const PatientManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [patients] = useState([
    {
      id: "P001",
      name: "John Doe",
      age: 45,
      gender: "Male",
      phone: "+1-234-567-8901",
      status: "Active",
      lastVisit: "2024-01-15",
      department: "Cardiology",
    },
    {
      id: "P002",
      name: "Jane Smith",
      age: 32,
      gender: "Female",
      phone: "+1-234-567-8902",
      status: "Discharged",
      lastVisit: "2024-01-10",
      department: "General Medicine",
    },
    {
      id: "P003",
      name: "Mike Johnson",
      age: 28,
      gender: "Male",
      phone: "+1-234-567-8903",
      status: "Active",
      lastVisit: "2024-01-20",
      department: "Orthopedics",
    },
    {
      id: "P004",
      name: "Sarah Wilson",
      age: 55,
      gender: "Female",
      phone: "+1-234-567-8904",
      status: "Admitted",
      lastVisit: "2024-01-18",
      department: "Surgery",
    },
  ]);

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Admitted":
        return "bg-blue-100 text-blue-800";
      case "Discharged":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Users className="h-6 w-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">
            Patient Management
          </h2>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Add New Patient
        </Button>
      </div>

      <Card>
        <CardHeader className="px-6 py-4">
          <div className="flex items-center justify-between">
            <CardTitle>Patient List</CardTitle>
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search patients..."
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
                    Patient ID
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Name
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Age
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Gender
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Phone
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Department
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Status
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Last Visit
                  </th>
                  <th className="text-left px-2 py-4 font-semibold text-gray-700 whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient) => (
                  <tr
                    key={patient.id}
                    className="border-b border-gray-200 hover:bg-gray-50 text-sm"
                  >
                    <td className="px-2 py-4 font-medium text-blue-600 whitespace-nowrap">
                      {patient.id}
                    </td>
                    <td className="px-2 py-4 font-medium whitespace-nowrap">
                      {patient.name}
                    </td>
                    <td className="px-2 py-4">{patient.age}</td>
                    <td className="px-2 py-4">{patient.gender}</td>
                    <td className="px-2 py-4">{patient.phone}</td>
                    <td className="px-2 py-4 whitespace-nowrap">
                      {patient.department}
                    </td>
                    <td className="px-2 py-4">
                      <Badge
                        className={`px-2 py-0.5 text-xs rounded-full ${getStatusBadge(
                          patient.status
                        )}`}
                      >
                        {patient.status}
                      </Badge>
                    </td>
                    <td className="px-2 py-4 whitespace-nowrap">
                      {patient.lastVisit}
                    </td>
                    <td className="px-2 py-4">
                      <div className="flex space-x-1">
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

          {filteredPatients.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No patients found matching your search criteria.
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Patients
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {patients.length}
                </p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Active Patients
                </p>
                <p className="text-2xl font-bold text-green-600">
                  {patients.filter((p) => p.status === "Active").length}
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
                <p className="text-sm font-medium text-gray-600">
                  Admitted Patients
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  {patients.filter((p) => p.status === "Admitted").length}
                </p>
              </div>
              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                <div className="h-4 w-4 bg-blue-600 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatientManagement;
