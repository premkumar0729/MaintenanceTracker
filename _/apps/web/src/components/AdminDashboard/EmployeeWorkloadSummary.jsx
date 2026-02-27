export function EmployeeWorkloadSummary({ employeeWorkload }) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Employee Workload Summary
      </h3>
      <div className="grid md:grid-cols-3 gap-4">
        {employeeWorkload.map((emp) => (
          <div
            key={emp.id}
            className="p-4 bg-gray-50 rounded-lg border border-gray-200"
          >
            <h4 className="font-semibold text-gray-900 mb-2">{emp.name}</h4>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Total:</span>
                <span className="font-medium">{emp.total}</span>
              </div>
              <div className="flex justify-between">
                <span>Pending:</span>
                <span className="text-yellow-600 font-medium">
                  {emp.pending}
                </span>
              </div>
              <div className="flex justify-between">
                <span>In Progress:</span>
                <span className="text-blue-600 font-medium">
                  {emp.inProgress}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Completed:</span>
                <span className="text-green-600 font-medium">
                  {emp.completed}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
