import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield, FileText } from "lucide-react";

const ConsentForm = () => {
  const [formData, setFormData] = useState({
    patientName: "",
    patientId: "",
    procedure: "",
    doctorName: "",
    risks: "",
    benefits: "",
    alternatives: "",
    patientConsent: false,
    witnessName: "",
    relationToPatient: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Consent form submitted:", formData);
    // Handle form submission logic here
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Shield className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Informed Consent Form
        </h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-blue-600" />
            <span>Patient Consent Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <Label htmlFor="procedure">Procedure/Treatment</Label>
                <Input
                  id="procedure"
                  value={formData.procedure}
                  onChange={(e) =>
                    handleInputChange("procedure", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="doctorName">Attending Doctor</Label>
                <Input
                  id="doctorName"
                  value={formData.doctorName}
                  onChange={(e) =>
                    handleInputChange("doctorName", e.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="risks">Risks and Complications</Label>
                <Textarea
                  id="risks"
                  value={formData.risks}
                  onChange={(e) => handleInputChange("risks", e.target.value)}
                  placeholder="Describe potential risks and complications..."
                  className="min-h-24"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="benefits">Benefits</Label>
                <Textarea
                  id="benefits"
                  value={formData.benefits}
                  onChange={(e) =>
                    handleInputChange("benefits", e.target.value)
                  }
                  placeholder="Describe expected benefits..."
                  className="min-h-24"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="alternatives">Alternative Treatments</Label>
                <Textarea
                  id="alternatives"
                  value={formData.alternatives}
                  onChange={(e) =>
                    handleInputChange("alternatives", e.target.value)
                  }
                  placeholder="Describe alternative treatment options..."
                  className="min-h-24"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="witnessName">Witness Name</Label>
                <Input
                  id="witnessName"
                  value={formData.witnessName}
                  onChange={(e) =>
                    handleInputChange("witnessName", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="relationToPatient">Relation to Patient</Label>
                <Input
                  id="relationToPatient"
                  value={formData.relationToPatient}
                  onChange={(e) =>
                    handleInputChange("relationToPatient", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="patientConsent"
                  checked={formData.patientConsent}
                  onCheckedChange={(checked) =>
                    handleInputChange("patientConsent", checked)
                  }
                />
                <Label htmlFor="patientConsent" className="text-sm">
                  I acknowledge that I have read and understood the information
                  provided above. I voluntarily consent to the
                  procedure/treatment described.
                </Label>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                Submit Consent Form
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

export default ConsentForm;
