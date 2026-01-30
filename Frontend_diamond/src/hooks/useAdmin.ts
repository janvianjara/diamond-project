import { useAuth } from "./useAuth";
import { useDiamonds } from "./useDiamonds";
import { useBids } from "./useBids";

/** Convenience hook for admin pages: auth + diamonds + bids. */
export function useAdmin() {
  const auth = useAuth();
  const diamonds = useDiamonds();
  const bids = useBids();
  return { ...auth, diamonds, bids };
}
