import { useAction } from "next-safe-action/hooks";
import { toast } from "./use-toast";
import { saveTicketAction } from "@/app/actions/saveTicketAction";

export const useSaveTicket = () =>
  useAction(saveTicketAction, {
    onSuccess: ({ data }) => {
      data?.message &&
        toast({
          variant: "default",
          title: "Success! 🚀",
          description: data?.message,
        });
    },
    onError: ({ error }) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Save failed",
      });
    },
  });
