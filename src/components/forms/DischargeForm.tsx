import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Calendar, User } from "lucide-react";

const DischargeForm = () => {
  const [formData, setFormData] = useState({
    patientName: "",
    patientId: "",
    admissionDate: "",
    dischargeDate: new Date().toISOString().split("T")[0],
    dischargingDoctor: "",
    diagnosis: "",
    treatment: "",
    condition: "",
    instructions: "",
    followUpDate: "",
    medications: "",
    dischargeType: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Discharge form submitted:", formData);
    // Handle form submission logic here
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <FileText className="h-6 w-6 text-green-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Patient Discharge Form
        </h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5 text-green-600" />
            <span>Discharge Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name</Label>
                <Input
                  id="patientName"
                  value={formData.patientName}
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
                  value={formData.patientId}
                  onChange={(e) =>
                    handleInputChange("patientId", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dischargingDoctor">Discharging Doctor</Label>
                <Input
                  id="dischargingDoctor"
                  value={formData.dischargingDoctor}
                  onChange={(e) =>
                    handleInputChange("dischargingDoctor", e.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="admissionDate">Admission Date</Label>
                <Input
                  id="admissionDate"
                  type="date"
                  value={formData.admissionDate}
                  onChange={(e) =>
                    handleInputChange("admissionDate", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dischargeDate">Discharge Date</Label>
                <Input
                  id="dischargeDate"
                  type="date"
                  value={formData.dischargeDate}
                  onChange={(e) =>
                    handleInputChange("dischargeDate", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dischargeType">Discharge Type</Label>
                <Select
                  value={formData.dischargeType}
                  onValueChange={(value) =>
                    handleInputChange("dischargeType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select discharge type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="routine">Routine</SelectItem>
                    <SelectItem value="transfer">Transfer</SelectItem>
                    <SelectItem value="ama">Against Medical Advice</SelectItem>
                    <SelectItem value="deceased">Deceased</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="diagnosis">Final Diagnosis</Label>
                <Textarea
                  id="diagnosis"
                  value={formData.diagnosis}
                  onChange={(e) =>
                    handleInputChange("diagnosis", e.target.value)
                  }
                  placeholder="Enter final diagnosis..."
                  className="min-h-24"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="treatment">Treatment Provided</Label>
                <Textarea
                  id="treatment"
                  value={formData.treatment}
                  onChange={(e) =>
                    handleInputChange("treatment", e.target.value)
                  }
                  placeholder="Describe treatment provided during stay..."
                  className="min-h-24"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="condition">Condition at Discharge</Label>
                <Textarea
                  id="condition"
                  value={formData.condition}
                  onChange={(e) =>
                    handleInputChange("condition", e.target.value)
                  }
                  placeholder="Describe patient's condition at discharge..."
                  className="min-h-24"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instructions">Discharge Instructions</Label>
                <Textarea
                  id="instructions"
                  value={formData.instructions}
                  onChange={(e) =>
                    handleInputChange("instructions", e.target.value)
                  }
                  placeholder="Post-discharge care instructions..."
                  className="min-h-24"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medications">Prescribed Medications</Label>
                <Textarea
                  id="medications"
                  value={formData.medications}
                  onChange={(e) =>
                    handleInputChange("medications", e.target.value)
                  }
                  placeholder="List prescribed medications with dosage..."
                  className="min-h-24"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="followUpDate">Follow-up Date</Label>
              <Input
                id="followUpDate"
                type="date"
                value={formData.followUpDate}
                onChange={(e) =>
                  handleInputChange("followUpDate", e.target.value)
                }
              />
            </div>

            <div className="flex space-x-4">
              <Button type="submit" className="bg-green-600 hover:bg-green-700">
                Complete Discharge
              </Button>
              <Button type="button" variant="outline">
                Save as Draft
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default DischargeForm;
