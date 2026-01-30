import { useAuth } from "./useAuth";
import { useUserBids } from "./useUserBids";
import { useResults } from "./useResults";

/** Convenience hook for user pages: auth + userBids + results. */
export function useUser() {
  const auth = useAuth();
  const userBids = useUserBids();
  const results = useResults();
  return { ...auth, userBids, results };
}
