import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Filter, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { toast, Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import StatusBadge from "@/components/StatusBadge";
import PriorityBadge from "@/components/PriorityBadge";

export default function MaintenanceDashboard() {
  const [user, setUser] = useState(null);
  const [filterPriority, setFilterPriority] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [remarks, setRemarks] = useState("");
  const queryClient = useQueryClient();

  // Fetch user profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/profile");
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);

          // Redirect if not maintenance
          if (data.user?.role && data.user.role !== "maintenance") {
            window.location.href = `/${data.user.role}`;
          }
        } else if (response.status === 401) {
          window.location.href = "/account/signin";
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };
    fetchProfile();
  }, []);

  // Fetch assigned complaints
  const { data: complaints = [], isLoading } = useQuery({
    queryKey: ["complaints"],
    queryFn: async () => {
      const response = await fetch("/api/complaints");
      if (!response.ok) throw new Error("Failed to fetch complaints");
      const data = await response.json();
      return data.complaints || [];
    },
  });

  // Update complaint mutation
  const updateComplaintMutation = useMutation({
    mutationFn: async ({ id, status, remarks }) => {
      const response = await fetch(`/api/complaints/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, remarks }),
      });
      if (!response.ok) throw new Error("Failed to update complaint");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
      toast.success("Complaint updated successfully!");
      setSelectedComplaint(null);
      setRemarks("");
    },
    onError: () => {
      toast.error("Failed to update complaint");
    },
  });

  const handleUpdateStatus = (complaintId, newStatus) => {
    updateComplaintMutation.mutate({ id: complaintId, status: newStatus });
  };

  const handleSaveRemarks = () => {
    if (!selectedComplaint) return;
    updateComplaintMutation.mutate({
      id: selectedComplaint.id,
      remarks,
    });
  };

  const filteredComplaints = filterPriority
    ? complaints.filter((c) => c.priority === filterPriority)
    : complaints;

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "pending").length,
    inProgress: complaints.filter((c) => c.status === "in_progress").length,
    completed: complaints.filter((c) => c.status === "completed").length,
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
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="text-gray-600" size={20} />
              <p className="text-sm text-gray-600">Assigned</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="text-yellow-600" size={20} />
              <p className="text-sm text-yellow-700">Pending</p>
            </div>
            <p className="text-2xl font-bold text-yellow-800">
              {stats.pending}
            </p>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="text-blue-600" size={20} />
              <p className="text-sm text-blue-700">In Progress</p>
            </div>
            <p className="text-2xl font-bold text-blue-800">
              {stats.inProgress}
            </p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="text-green-600" size={20} />
              <p className="text-sm text-green-700">Completed</p>
            </div>
            <p className="text-2xl font-bold text-green-800">
              {stats.completed}
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 mb-6">
          <Filter size={20} className="text-gray-600" />
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>

        {/* Complaints List */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Assigned Tasks</h2>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-gray-600">
              Loading tasks...
            </div>
          ) : filteredComplaints.length === 0 ? (
            <div className="p-8 text-center text-gray-600">
              No tasks assigned yet.
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredComplaints.map((complaint) => (
                <div
                  key={complaint.id}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900">
                      {complaint.title}
                    </h3>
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
                      Date:{" "}
                      {new Date(complaint.created_at).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2">
                    {complaint.status === "pending" && (
                      <button
                        onClick={() =>
                          handleUpdateStatus(complaint.id, "in_progress")
                        }
                        disabled={updateComplaintMutation.isPending}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                      >
                        Start Work
                      </button>
                    )}

                    {complaint.status === "in_progress" && (
                      <button
                        onClick={() =>
                          handleUpdateStatus(complaint.id, "completed")
                        }
                        disabled={updateComplaintMutation.isPending}
                        className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                      >
                        Mark Complete
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setSelectedComplaint(complaint);
                        setRemarks(complaint.remarks || "");
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      {complaint.remarks ? "Edit Remarks" : "Add Remarks"}
                    </button>
                  </div>

                  {complaint.remarks && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm font-medium text-gray-900 mb-1">
                        Work Remarks:
                      </p>
                      <p className="text-sm text-gray-700">
                        {complaint.remarks}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Remarks Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Add Work Remarks
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Complaint: {selectedComplaint.title}
            </p>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Enter work details, progress, or notes..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={handleSaveRemarks}
                disabled={updateComplaintMutation.isPending}
                className="flex-1 px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {updateComplaintMutation.isPending
                  ? "Saving..."
                  : "Save Remarks"}
              </button>
              <button
                onClick={() => {
                  setSelectedComplaint(null);
                  setRemarks("");
                }}
                className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
