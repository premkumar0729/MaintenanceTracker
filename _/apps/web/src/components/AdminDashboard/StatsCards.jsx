import { BarChart3 } from "lucide-react";

export function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex items-center gap-2 mb-2">
          <BarChart3 className="text-gray-600" size={20} />
          <p className="text-sm text-gray-600">Total</p>
        </div>
        <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <p className="text-sm text-yellow-700 mb-2">Pending</p>
        <p className="text-2xl font-bold text-yellow-800">{stats.pending}</p>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-700 mb-2">In Progress</p>
        <p className="text-2xl font-bold text-blue-800">{stats.inProgress}</p>
      </div>

      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
        <p className="text-sm text-green-700 mb-2">Completed</p>
        <p className="text-2xl font-bold text-green-800">{stats.completed}</p>
      </div>
    </div>
  );
}
