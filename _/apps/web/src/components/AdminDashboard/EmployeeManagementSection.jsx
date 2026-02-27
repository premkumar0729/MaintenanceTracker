import { Plus } from "lucide-react";
import { EmployeeForm } from "./EmployeeForm";
import { EmployeeTable } from "./EmployeeTable";
import { EmployeeWorkloadSummary } from "./EmployeeWorkloadSummary";

export function EmployeeManagementSection({
  showEmployeeForm,
  setShowEmployeeForm,
  editingEmployee,
  setEditingEmployee,
  employeeName,
  setEmployeeName,
  employeeEmail,
  setEmployeeEmail,
  employeeId,
  setEmployeeId,
  employeeDept,
  setEmployeeDept,
  employeeContact,
  setEmployeeContact,
  employeeSpec,
  setEmployeeSpec,
  onEmployeeSubmit,
  onResetForm,
  employeeWorkload,
  onEditEmployee,
  onToggleStatus,
  isSubmitting,
}) {
  return (
    <div className="mb-6 space-y-6">
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">
            Employee Management
          </h2>
          <button
            onClick={() => {
              onResetForm();
              setEditingEmployee(null);
              setShowEmployeeForm(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            Add Employee
          </button>
        </div>

        {showEmployeeForm && (
          <EmployeeForm
            editingEmployee={editingEmployee}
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
            onSubmit={onEmployeeSubmit}
            onCancel={() => {
              setShowEmployeeForm(false);
              setEditingEmployee(null);
              onResetForm();
            }}
            isSubmitting={isSubmitting}
          />
        )}

        <EmployeeTable
          employeeWorkload={employeeWorkload}
          onEditEmployee={onEditEmployee}
          onToggleStatus={onToggleStatus}
        />
      </div>

      <EmployeeWorkloadSummary employeeWorkload={employeeWorkload} />
    </div>
  );
}
