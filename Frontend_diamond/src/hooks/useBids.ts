import { useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchAdminBids,
  fetchBidById,
  fetchUserBidsForBid,
  createBid,
  activateBid,
  declareResult,
  setSelectedBid,
  clearCurrentBid,
  clearBidsError,
  clearUserBids,
} from "../store/slices/bidsSlice";

export function useBids(diamondId?: string) {
  const dispatch = useAppDispatch();

  const {
    list,
    currentBid,
    userBids,
    selected,
    loading,
    createLoading,
    error,
  } = useAppSelector((s) => s.bids);

  /* =========================
     FILTER BIDS BY DIAMOND
     (frontend responsibility)
  ========================= */
  const bids = useMemo(() => {
    if (!diamondId) return list;
    return list.filter((b) => (b.diamondId ?? b.diamond_id) === diamondId);
  }, [list, diamondId]);

  /* =========================
     ACTION WRAPPERS
  ========================= */

  const loadAdminBids = useCallback(
    () => dispatch(fetchAdminBids()),
    [dispatch]
  );

  const loadBidById = useCallback(
    (bidId: string) => dispatch(fetchBidById(bidId)),
    [dispatch]
  );

  const loadUserBids = useCallback(
    (bidId: string) => dispatch(fetchUserBidsForBid(bidId)),
    [dispatch]
  );

  const create = useCallback(
    (
      diamondId: string,
      baseBidPrice: number,
      startTime: string,
      endTime: string
    ) =>
      dispatch(
        createBid({
          diamond_id: diamondId,
          base_bid_price: baseBidPrice,
          start_time: startTime,
          end_time: endTime,
        })
      ),
    [dispatch]
  );

  const activate = useCallback(
    (bidId: string) => dispatch(activateBid(bidId)),
    [dispatch]
  );

  const declare = useCallback(
    (bidId: string) => dispatch(declareResult(bidId)),
    [dispatch]
  );

  /* =========================
     RETURN API
  ========================= */
  return {
    bids,
    allBids: list,
    currentBid,
    userBids,
    selectedBid: selected,
    loading,
    createLoading,
    error,

    fetchAdminBids: loadAdminBids,
    fetchBidById: loadBidById,
    fetchUserBidsForBid: loadUserBids,
    createBid: create,
    activateBid: activate,
    declareResult: declare,

    setSelectedBid: (bid: typeof selected) =>
      dispatch(setSelectedBid(bid)),
    clearCurrentBid: () => dispatch(clearCurrentBid()),
    clearError: () => dispatch(clearBidsError()),
    clearUserBids: () => dispatch(clearUserBids()),
  };
}
