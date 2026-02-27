import { BarChart3, Settings, Filter } from "lucide-react";

export function ActionButtons({
  showAnalytics,
  setShowAnalytics,
  showEmployeeManagement,
  setShowEmployeeManagement,
  filterStatus,
  setFilterStatus,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <button
        onClick={() => setShowAnalytics(!showAnalytics)}
        className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
      >
        <BarChart3 size={20} />
        {showAnalytics ? "Hide Analytics" : "Show Analytics"}
      </button>

      <button
        onClick={() => setShowEmployeeManagement(!showEmployeeManagement)}
        className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
      >
        <Settings size={20} />
        {showEmployeeManagement ? "Hide Employees" : "Manage Employees"}
      </button>

      <div className="flex items-center gap-2">
        <Filter size={20} className="text-gray-600" />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
}
