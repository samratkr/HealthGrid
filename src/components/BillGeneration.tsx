import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Receipt, Calculator, Plus, Trash2, Eye, Download } from "lucide-react";

const BillGeneration = () => {
  const [billData, setBillData] = useState({
    patientName: "",
    patientId: "",
    billDate: new Date().toISOString().split("T")[0],
    doctorName: "",
    department: "",
  });

  const [services, setServices] = useState([
    {
      id: 1,
      description: "Consultation Fee",
      quantity: 1,
      rate: 500,
      amount: 500,
    },
    { id: 2, description: "Lab Tests", quantity: 1, rate: 1200, amount: 1200 },
  ]);

  const [newService, setNewService] = useState({
    description: "",
    quantity: 1,
    rate: 0,
  });

  const addService = () => {
    if (newService.description && newService.rate > 0) {
      const service = {
        id: Date.now(),
        ...newService,
        amount: newService.quantity * newService.rate,
      };
      setServices([...services, service]);
      setNewService({ description: "", quantity: 1, rate: 0 });
    }
  };

  const removeService = (id: number) => {
    setServices(services.filter((service) => service.id !== id));
  };

  const updateService = (id: number, field: string, value: string | number) => {
    setServices(
      services.map((service) => {
        if (service.id === id) {
          const updated = { ...service, [field]: value };
          if (field === "quantity" || field === "rate") {
            updated.amount = updated.quantity * updated.rate;
          }
          return updated;
        }
        return service;
      })
    );
  };

  const subtotal = services.reduce((sum, service) => sum + service.amount, 0);
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax;

  const handleInputChange = (field: string, value: string) => {
    setBillData((prev) => ({ ...prev, [field]: value }));
  };

  const generateBill = () => {
    console.log("Generating bill:", {
      billData,
      services,
      subtotal,
      tax,
      total,
    });
    // Handle bill generation logic here
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Receipt className="h-6 w-6 text-orange-600" />
          <h2 className="text-2xl font-bold text-gray-800">Bill Generation</h2>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button className="bg-orange-600 hover:bg-orange-700">
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Patient Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name</Label>
                <Input
                  id="patientName"
                  value={billData.patientName}
                  onChange={(e) =>
                    handleInputChange("patientName", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="patientId">Patient ID</Label>
                <Input
                  id="patientId"
                  value={billData.patientId}
                  onChange={(e) =>
                    handleInputChange("patientId", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="billDate">Bill Date</Label>
                <Input
                  id="billDate"
                  type="date"
                  value={billData.billDate}
                  onChange={(e) =>
                    handleInputChange("billDate", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="doctorName">Doctor Name</Label>
                <Input
                  id="doctorName"
                  value={billData.doctorName}
                  onChange={(e) =>
                    handleInputChange("doctorName", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="department">Department</Label>
                <Select
                  value={billData.department}
                  onValueChange={(value) =>
                    handleInputChange("department", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Medicine</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="orthopedics">Orthopedics</SelectItem>
                    <SelectItem value="surgery">Surgery</SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bill Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calculator className="h-5 w-5 text-orange-600" />
              <span>Bill Summary</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (18% GST):</span>
              <span className="font-semibold">₹{tax.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2">
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-orange-600">₹{total.toFixed(2)}</span>
              </div>
            </div>
            <Button
              onClick={generateBill}
              className="w-full bg-orange-600 hover:bg-orange-700"
            >
              Generate Bill
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Services */}
      <Card>
        <CardHeader>
          <CardTitle>Services & Charges</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Add New Service */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="space-y-2">
              <Label htmlFor="serviceDescription">Service Description</Label>
              <Input
                id="serviceDescription"
                value={newService.description}
                onChange={(e) =>
                  setNewService((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                placeholder="Enter service name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={newService.quantity}
                onChange={(e) =>
                  setNewService((prev) => ({
                    ...prev,
                    quantity: parseInt(e.target.value) || 1,
                  }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rate">Rate (₹)</Label>
              <Input
                id="rate"
                type="number"
                min="0"
                step="0.01"
                value={newService.rate}
                onChange={(e) =>
                  setNewService((prev) => ({
                    ...prev,
                    rate: parseFloat(e.target.value) || 0,
                  }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Amount</Label>
              <div className="h-10 px-3 py-2 bg-gray-100 rounded-md flex items-center">
                ₹{(newService.quantity * newService.rate).toFixed(2)}
              </div>
            </div>

            <div className="space-y-2">
              <Label>&nbsp;</Label>
              <Button onClick={addService} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
          </div>

          {/* Services List */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-3 font-semibold text-gray-700">
                    Service Description
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-700">
                    Quantity
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-700">
                    Rate (₹)
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-700">
                    Amount (₹)
                  </th>
                  <th className="text-left p-3 font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id} className="border-b border-gray-100">
                    <td className="p-3">
                      <Input
                        value={service.description}
                        onChange={(e) =>
                          updateService(
                            service.id,
                            "description",
                            e.target.value
                          )
                        }
                      />
                    </td>
                    <td className="p-3">
                      <Input
                        type="number"
                        min="1"
                        value={service.quantity}
                        onChange={(e) =>
                          updateService(
                            service.id,
                            "quantity",
                            parseInt(e.target.value) || 1
                          )
                        }
                        className="w-20"
                      />
                    </td>
                    <td className="p-3">
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        value={service.rate}
                        onChange={(e) =>
                          updateService(
                            service.id,
                            "rate",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-24"
                      />
                    </td>
                    <td className="p-3 font-semibold">
                      {service.amount.toFixed(2)}
                    </td>
                    <td className="p-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeService(service.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {services.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No services added yet. Add services using the form above.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BillGeneration;
