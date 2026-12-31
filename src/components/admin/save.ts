import { toast } from "sonner";

/** Runs a change, reporting success or the reason it failed (such as full storage). */
export function attempt(action: () => void, success?: string): boolean {
  try {
    action();
    if (success) toast.success(success);
    return true;
  } catch (error) {
    toast.error(error instanceof Error ? error.message : "That change couldn't be saved. Try again.");
    return false;
  }
}
