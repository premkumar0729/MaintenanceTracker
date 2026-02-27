export function AssignmentModal({
  selectedComplaint,
  assignTo,
  setAssignTo,
  maintenanceStaff,
  onAssign,
  onCancel,
  isAssigning,
}) {
  if (!selectedComplaint) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Assign Complaint
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Complaint: {selectedComplaint.title}
        </p>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Maintenance Staff
          </label>
          <select
            value={assignTo}
            onChange={(e) => setAssignTo(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="">Choose staff member...</option>
            {maintenanceStaff.map((staff) => (
              <option key={staff.id} value={staff.id}>
                {staff.name || staff.email}{" "}
                {staff.department && `(${staff.department})`}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onAssign}
            disabled={isAssigning || !assignTo}
            className="flex-1 px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {isAssigning ? "Assigning..." : "Assign"}
          </button>
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
