import { useMutation } from "@tanstack/react-query";
import { api, type LeadInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateLead() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: LeadInput) => {
      // In a real app this would post to backend. 
      // For this landing page, we'll simulate the successful intent since the main action is redirecting to Telegram.
      // However, we strictly follow the requested structure.
      
      const res = await fetch(api.leads.create.path, {
        method: api.leads.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.leads.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('Failed to capture lead');
      }
      return api.leads.create.responses[201].parse(await res.json());
    },
    onError: (error) => {
      console.error("Lead capture error:", error);
      // We don't want to block the user if this background tracking fails
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: error.message
      });
    }
  });
}
