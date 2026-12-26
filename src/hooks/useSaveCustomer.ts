import { saveCustomerAction } from "@/app/actions/saveCustomerAction";
import { useAction } from "next-safe-action/hooks";
import { toast } from "./use-toast";

export const useSaveCustomer = () =>
  useAction(saveCustomerAction, {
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
