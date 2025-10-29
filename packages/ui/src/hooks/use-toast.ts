import { toast } from "sonner";

export const useToast = () => {
  return {
    toast: toast,
    toasts: [], // This would need to be implemented with a proper toast queue
  };
};

export { toast };