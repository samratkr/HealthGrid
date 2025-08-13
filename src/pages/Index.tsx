
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, UserPlus, FileText, Calendar, Activity, Pill, FlaskConical } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';
import AdmissionForm from '../components/forms/AdmissionForm';
import ConsentForm from '../components/forms/ConsentForm';
import DischargeForm from '../components/forms/DischargeForm';
import OPDForm from '../components/forms/OPDForm';
import PatientManagement from '../components/PatientManagement';
import DoctorManagement from '../components/DoctorManagement';
import BillGeneration from '../components/BillGeneration';
import AdminPanel from '../components/AdminPanel';

const Index = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userRole, setUserRole] = useState('admin'); // admin, doctor, nurse, receptionist
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard userRole={userRole} />;
      case 'admission':
        return <AdmissionForm />;
      case 'consent':
        return <ConsentForm />;
      case 'discharge':
        return <DischargeForm />;
      case 'opd':
        return <OPDForm />;
      case 'patients':
        return <PatientManagement />;
      case 'doctors':
        return <DoctorManagement />;
      case 'billing':
        return <BillGeneration />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <Dashboard userRole={userRole} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        userRole={userRole}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col">
        <Header 
          userRole={userRole} 
          setUserRole={setUserRole}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Index;
