import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useEmployeeManagement() {
  const queryClient = useQueryClient();

  const createEmployeeMutation = useMutation({
    mutationFn: async (employeeData) => {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employeeData),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create employee");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-users"] });
      queryClient.invalidateQueries({ queryKey: ["maintenance-staff"] });
      toast.success("Employee added successfully!");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const updateEmployeeMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update employee");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-users"] });
      queryClient.invalidateQueries({ queryKey: ["maintenance-staff"] });
      toast.success("Employee updated successfully!");
    },
    onError: () => {
      toast.error("Failed to update employee");
    },
  });

  const toggleEmployeeStatusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      const response = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("Failed to update status");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-users"] });
      queryClient.invalidateQueries({ queryKey: ["maintenance-staff"] });
      toast.success("Status updated successfully!");
    },
    onError: () => {
      toast.error("Failed to update status");
    },
  });

  return {
    createEmployeeMutation,
    updateEmployeeMutation,
    toggleEmployeeStatusMutation,
  };
}
