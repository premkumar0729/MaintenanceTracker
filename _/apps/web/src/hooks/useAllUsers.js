import { useQuery } from "@tanstack/react-query";

export function useAllUsers(enabled) {
  const { data: allUsers = [] } = useQuery({
    queryKey: ["all-users"],
    queryFn: async () => {
      const response = await fetch("/api/users");
      if (!response.ok) throw new Error("Failed to fetch users");
      const data = await response.json();
      return data.users || [];
    },
    enabled,
  });

  return { allUsers };
}
