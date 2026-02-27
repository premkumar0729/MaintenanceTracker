import { Edit, XCircle, CheckCircle } from "lucide-react";

export function EmployeeTable({
  employeeWorkload,
  onEditEmployee,
  onToggleStatus,
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Employee ID
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Department
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Contact
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Specialization
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Workload
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {employeeWorkload.map((employee) => (
            <tr key={employee.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-900">
                {employee.employee_id || "-"}
              </td>
              <td className="px-4 py-3 text-sm font-medium text-gray-900">
                {employee.name}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {employee.department || "-"}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {employee.contact_number || "-"}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {employee.specialization || "-"}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    employee.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {employee.status || "active"}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {employee.total} ({employee.inProgress} active)
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEditEmployee(employee)}
                    className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                    title="Edit"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() =>
                      onToggleStatus({
                        id: employee.id,
                        status:
                          employee.status === "active" ? "inactive" : "active",
                      })
                    }
                    className={`p-1 rounded ${
                      employee.status === "active"
                        ? "text-red-600 hover:bg-red-50"
                        : "text-green-600 hover:bg-green-50"
                    }`}
                    title={
                      employee.status === "active" ? "Deactivate" : "Activate"
                    }
                  >
                    {employee.status === "active" ? (
                      <XCircle size={16} />
                    ) : (
                      <CheckCircle size={16} />
                    )}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
