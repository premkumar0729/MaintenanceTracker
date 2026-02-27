import { UserPlus, Users as UsersIcon } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import PriorityBadge from "@/components/PriorityBadge";

export function ComplaintsList({ complaints, isLoading, onAssignClick }) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">All Complaints</h2>
        </div>
        <div className="p-8 text-center text-gray-600">
          Loading complaints...
        </div>
      </div>
    );
  }

  if (complaints.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">All Complaints</h2>
        </div>
        <div className="p-8 text-center text-gray-600">
          No complaints found.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900">All Complaints</h2>
      </div>

      <div className="divide-y divide-gray-200">
        {complaints.map((complaint) => (
          <div
            key={complaint.id}
            className="p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-2">
              <h3 className="font-semibold text-gray-900">{complaint.title}</h3>
              <div className="flex gap-2">
                <StatusBadge status={complaint.status} />
                <PriorityBadge priority={complaint.priority} />
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-2">
              {complaint.description}
            </p>

            <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-3">
              <span className="capitalize">Type: {complaint.type}</span>
              <span>Location: {complaint.location}</span>
              <span>Submitted by: {complaint.created_by_name}</span>
              <span>
                Date: {new Date(complaint.created_at).toLocaleDateString()}
              </span>
            </div>

            {complaint.assigned_to_name ? (
              <div className="flex items-center gap-2 text-sm">
                <UsersIcon size={16} className="text-blue-600" />
                <span className="text-gray-700">
                  Assigned to:{" "}
                  <span className="font-medium">
                    {complaint.assigned_to_name}
                  </span>
                </span>
              </div>
            ) : (
              <button
                onClick={() => onAssignClick(complaint)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                <UserPlus size={16} />
                Assign to Staff
              </button>
            )}

            {complaint.remarks && (
              <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm font-medium text-gray-900 mb-1">
                  Work Remarks:
                </p>
                <p className="text-sm text-gray-700">{complaint.remarks}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
