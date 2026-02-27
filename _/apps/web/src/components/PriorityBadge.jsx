export default function PriorityBadge({ priority }) {
  const styles = {
    low: "bg-gray-100 text-gray-800 border-gray-200",
    medium: "bg-orange-100 text-orange-800 border-orange-200",
    high: "bg-red-100 text-red-800 border-red-200",
  };

  const labels = {
    low: "Low",
    medium: "Medium",
    high: "High",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[priority] || styles.low}`}
    >
      {labels[priority] || priority}
    </span>
  );
}
