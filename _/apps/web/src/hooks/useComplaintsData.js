import { useQuery } from "@tanstack/react-query";

export function useComplaintsData(filterStatus) {
  const { data: complaints = [], isLoading } = useQuery({
    queryKey: ["complaints", filterStatus],
    queryFn: async () => {
      const url = filterStatus
        ? `/api/complaints?status=${filterStatus}`
        : "/api/complaints";
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch complaints");
      const data = await response.json();
      return data.complaints || [];
    },
  });

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "pending").length,
    inProgress: complaints.filter((c) => c.status === "in_progress").length,
    completed: complaints.filter((c) => c.status === "completed").length,
  };

  return { complaints, isLoading, stats };
}
