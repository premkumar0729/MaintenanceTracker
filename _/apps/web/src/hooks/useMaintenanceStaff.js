import { useQuery } from "@tanstack/react-query";

export function useMaintenanceStaff() {
  const { data: maintenanceStaff = [] } = useQuery({
    queryKey: ["maintenance-staff"],
    queryFn: async () => {
      const response = await fetch("/api/users?role=maintenance");
      if (!response.ok) throw new Error("Failed to fetch staff");
      const data = await response.json();
      return data.users || [];
    },
  });

  return { maintenanceStaff };
}
