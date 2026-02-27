import { useQuery } from "@tanstack/react-query";

export function useAnalytics(enabled) {
  const { data: analytics } = useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      const response = await fetch("/api/analytics");
      if (!response.ok) throw new Error("Failed to fetch analytics");
      return response.json();
    },
    enabled,
  });

  return { analytics };
}
