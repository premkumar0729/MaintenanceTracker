import { useState } from "react";
import { toast, Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import { useAdminProfile } from "@/hooks/useAdminProfile";
import { useComplaintsData } from "@/hooks/useComplaintsData";
import { useMaintenanceStaff } from "@/hooks/useMaintenanceStaff";
import { useAllUsers } from "@/hooks/useAllUsers";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useComplaintAssignment } from "@/hooks/useComplaintAssignment";
import { useEmployeeManagement } from "@/hooks/useEmployeeManagement";
import { StatsCards } from "@/components/AdminDashboard/StatsCards";
import { ActionButtons } from "@/components/AdminDashboard/ActionButtons";
import { AnalyticsSection } from "@/components/AdminDashboard/AnalyticsSection";
import { EmployeeManagementSection } from "@/components/AdminDashboard/EmployeeManagementSection";
import { ComplaintsList } from "@/components/AdminDashboard/ComplaintsList";
import { AssignmentModal } from "@/components/AdminDashboard/AssignmentModal";

export default function AdminDashboard() {
  const [filterStatus, setFilterStatus] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [assignTo, setAssignTo] = useState("");
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showEmployeeManagement, setShowEmployeeManagement] = useState(false);
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Employee form state
  const [employeeName, setEmployeeName] = useState("");
  const [employeeEmail, setEmployeeEmail] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [employeeDept, setEmployeeDept] = useState("");
  const [employeeContact, setEmployeeContact] = useState("");
  const [employeeSpec, setEmployeeSpec] = useState("");

  const { user } = useAdminProfile();
  const { complaints, isLoading, stats } = useComplaintsData(filterStatus);
  const { maintenanceStaff } = useMaintenanceStaff();
  const { allUsers } = useAllUsers(showEmployeeManagement);
  const { analytics } = useAnalytics(showAnalytics);
  const { assignComplaintMutation } = useComplaintAssignment();
  const {
    createEmployeeMutation,
    updateEmployeeMutation,
    toggleEmployeeStatusMutation,
  } = useEmployeeManagement();

  const resetEmployeeForm = () => {
    setEmployeeName("");
    setEmployeeEmail("");
    setEmployeeId("");
    setEmployeeDept("");
    setEmployeeContact("");
    setEmployeeSpec("");
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setEmployeeName(employee.name || "");
    setEmployeeEmail(employee.email || "");
    setEmployeeId(employee.employee_id || "");
    setEmployeeDept(employee.department || "");
    setEmployeeContact(employee.contact_number || "");
    setEmployeeSpec(employee.specialization || "");
    setShowEmployeeForm(true);
  };

  const handleEmployeeSubmit = (e) => {
    e.preventDefault();

    if (!employeeName || !employeeEmail || !employeeId) {
      toast.error("Please fill in all required fields");
      return;
    }

    const employeeData = {
      name: employeeName,
      email: employeeEmail,
      employee_id: employeeId,
      department: employeeDept,
      contact_number: employeeContact,
      specialization: employeeSpec,
    };

    if (editingEmployee) {
      updateEmployeeMutation.mutate(
        {
          id: editingEmployee.id,
          data: employeeData,
        },
        {
          onSuccess: () => {
            resetEmployeeForm();
            setShowEmployeeForm(false);
            setEditingEmployee(null);
          },
        },
      );
    } else {
      createEmployeeMutation.mutate(employeeData, {
        onSuccess: () => {
          resetEmployeeForm();
          setShowEmployeeForm(false);
        },
      });
    }
  };

  // Calculate employee workload
  const maintenanceEmployees = allUsers.filter((u) => u.role === "maintenance");
  const employeeWorkload = maintenanceEmployees.map((emp) => {
    const assigned = complaints.filter((c) => c.assigned_to === emp.id);
    return {
      ...emp,
      total: assigned.length,
      pending: assigned.filter((c) => c.status === "pending").length,
      inProgress: assigned.filter((c) => c.status === "in_progress").length,
      completed: assigned.filter((c) => c.status === "completed").length,
    };
  });

  const handleAssign = () => {
    if (!selectedComplaint || !assignTo) {
      toast.error("Please select a staff member");
      return;
    }
    assignComplaintMutation.mutate(
      {
        complaintId: selectedComplaint.id,
        assignedTo: parseInt(assignTo),
      },
      {
        onSuccess: () => {
          setSelectedComplaint(null);
          setAssignTo("");
        },
      },
    );
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-center" />
      <Navbar user={user} />

      <div className="max-w-7xl mx-auto px-4 py-6 md:px-6">
        <StatsCards stats={stats} />

        <ActionButtons
          showAnalytics={showAnalytics}
          setShowAnalytics={setShowAnalytics}
          showEmployeeManagement={showEmployeeManagement}
          setShowEmployeeManagement={setShowEmployeeManagement}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
        />

        {showAnalytics && analytics && (
          <AnalyticsSection analytics={analytics} stats={stats} />
        )}

        {showEmployeeManagement && (
          <EmployeeManagementSection
            showEmployeeForm={showEmployeeForm}
            setShowEmployeeForm={setShowEmployeeForm}
            editingEmployee={editingEmployee}
            setEditingEmployee={setEditingEmployee}
            employeeName={employeeName}
            setEmployeeName={setEmployeeName}
            employeeEmail={employeeEmail}
            setEmployeeEmail={setEmployeeEmail}
            employeeId={employeeId}
            setEmployeeId={setEmployeeId}
            employeeDept={employeeDept}
            setEmployeeDept={setEmployeeDept}
            employeeContact={employeeContact}
            setEmployeeContact={setEmployeeContact}
            employeeSpec={employeeSpec}
            setEmployeeSpec={setEmployeeSpec}
            onEmployeeSubmit={handleEmployeeSubmit}
            onResetForm={resetEmployeeForm}
            employeeWorkload={employeeWorkload}
            onEditEmployee={handleEditEmployee}
            onToggleStatus={(params) =>
              toggleEmployeeStatusMutation.mutate(params)
            }
            isSubmitting={
              createEmployeeMutation.isPending ||
              updateEmployeeMutation.isPending
            }
          />
        )}

        <ComplaintsList
          complaints={complaints}
          isLoading={isLoading}
          onAssignClick={setSelectedComplaint}
        />
      </div>

      <AssignmentModal
        selectedComplaint={selectedComplaint}
        assignTo={assignTo}
        setAssignTo={setAssignTo}
        maintenanceStaff={maintenanceStaff}
        onAssign={handleAssign}
        onCancel={() => {
          setSelectedComplaint(null);
          setAssignTo("");
        }}
        isAssigning={assignComplaintMutation.isPending}
      />
    </div>
  );
}
