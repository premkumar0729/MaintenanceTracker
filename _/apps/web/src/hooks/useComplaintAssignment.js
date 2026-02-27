import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useComplaintAssignment() {
  const queryClient = useQueryClient();

  const assignComplaintMutation = useMutation({
    mutationFn: async ({ complaintId, assignedTo }) => {
      const response = await fetch(`/api/complaints/${complaintId}/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignedTo }),
      });
      if (!response.ok) throw new Error("Failed to assign complaint");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
      toast.success("Complaint assigned successfully!");
    },
    onError: () => {
      toast.error("Failed to assign complaint");
    },
  });

  return { assignComplaintMutation };
}
