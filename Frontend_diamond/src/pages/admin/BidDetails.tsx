import { useEffect, useState, useCallback, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useBids } from "../../hooks/useBids";
import type { Bid, UserBid } from "../../utils/types";
import "../../styles/layout.css";

/**
 * Admin BidDetails: bid info, status, user bid list (highest highlighted),
 * Activate Bid (only if DRAFT), Declare Result (only if CLOSED and result not declared).
 * After result: read-only, winner shown, losers marked.
 */
export default function BidDetails() {
  const { bidId } = useParams<{ bidId: string }>();
  const {
    currentBid,
    userBids,
    loading,
    error,
    fetchBidById,
    fetchUserBidsForBid,
    activateBid,
    declareResult,
    clearError,
    clearCurrentBid,
  } = useBids();
  const [activating, setActivating] = useState(false);
  const [declaring, setDeclaring] = useState(false);

  useEffect(() => {
    if (bidId) {
      fetchBidById(bidId);
      fetchUserBidsForBid(bidId);
    }
    return () => {
      clearCurrentBid();
    };
  }, [bidId]);

  const handleActivate = useCallback(async () => {
    if (!bidId || !currentBid || currentBid.status !== "DRAFT") return;
    setActivating(true);
    clearError();
    try {
      await activateBid(bidId).unwrap();
      await fetchBidById(bidId);
    } catch {
      // error from slice
    } finally {
      setActivating(false);
    }
  }, [bidId, currentBid, activateBid, fetchBidById, clearError]);

  const endTimeForDeclare = currentBid?.end_time ?? currentBid?.endTime;
  const hasEndedForDeclare = endTimeForDeclare ? new Date(endTimeForDeclare).getTime() <= Date.now() : false;
  const canDeclare = (currentBid?.status === "CLOSED" || (currentBid?.status === "ACTIVE" && hasEndedForDeclare)) && !currentBid?.resultDeclared;

  const handleDeclareResult = useCallback(async () => {
    if (!bidId || !currentBid || !canDeclare) return;
    setDeclaring(true);
    clearError();
    try {
      await declareResult(bidId).unwrap();
      await fetchBidById(bidId);
      await fetchUserBidsForBid(bidId);
    } catch {
      // error from slice
    } finally {
      setDeclaring(false);
    }
  }, [bidId, currentBid, canDeclare, declareResult, fetchBidById, fetchUserBidsForBid, clearError]);

  // Display order: backend may send isHighest; otherwise sort by amount (display only, do not compute winner)
  const sortedUserBids = useMemo(() => {
    if (!userBids.length) return [];
    const hasIsHighest = userBids.some((ub) => ub.isHighest === true);
    if (hasIsHighest)
      return [...userBids].sort((a, b) =>
        a.isHighest ? -1 : b.isHighest ? 1 : b.amount - a.amount
      );
    return [...userBids].sort((a, b) => b.amount - a.amount);
  }, [userBids]);

  const startTimeVal = currentBid?.start_time ?? currentBid?.startTime;
  const canActivate =
    currentBid?.status === "DRAFT" &&
    startTimeVal &&
    new Date(startTimeVal).getTime() <= Date.now();

  const canDeclareResult = canDeclare;

  const isReadOnly = currentBid?.resultDeclared === true;

  if (!bidId) return null;
  if (loading && !currentBid) return <div className="loading">Loading bid…</div>;
  if (error && !currentBid) return <div className="alert-error">{error}</div>;
  if (!currentBid) return <div className="alert-error">Bid not found.</div>;

  const bid = currentBid as Bid;

  return (
    <div>
      <div className="page-header">
        <h2>Bid details</h2>
        <Link to="/admin/bids">
          ← Bids
        </Link>
      </div>
      {error && <div className="alert-error">{error}</div>}

      <section className="card" style={{ marginBottom: "1rem" }}>
        <h3>Bid info</h3>
        <p><strong>Diamond:</strong> {(bid as any).diamond?.name ?? bid.diamondId ?? bid.diamond_id ?? "—"}</p>
        <p><strong>Base Price:</strong> ${Number((bid as any).base_bid_price ?? (bid as any).baseBidPrice ?? 0).toFixed(2)}</p>
        <p><strong>Start:</strong> {(bid.start_time ?? bid.startTime) ? new Date((bid.start_time ?? bid.startTime) as string).toLocaleString() : "—"}</p>
        <p><strong>End:</strong> {(bid.end_time ?? bid.endTime) ? new Date((bid.end_time ?? bid.endTime) as string).toLocaleString() : "—"}</p>
        <p><strong>Status:</strong> <span className={`badge badge-${bid.status.toLowerCase()}`}>{bid.status}</span></p>
        {bid.resultDeclared && (
          <p><strong>Winner:</strong> {bid.winnerId ?? "—"}</p>
        )}
      </section>

      {!isReadOnly && (
        <div className="form-actions" style={{ marginBottom: "1rem" }}>
          {canActivate && (
            <button type="button" onClick={handleActivate} disabled={activating}>
              {activating ? "Activating…" : "Activate bid"}
            </button>
          )}
          {canDeclareResult && (
            <button type="button" onClick={handleDeclareResult} disabled={declaring}>
              {declaring ? "Declaring…" : "Declare result"}
            </button>
          )}
        </div>
      )}

      <section className="card">
        <h3>User bids</h3>
        {loading && !userBids.length ? (
          <div className="loading">Loading user bids…</div>
        ) : (
          <ul className="card-list" style={{ listStyle: "none", paddingLeft: 0 }}>
            {sortedUserBids.length === 0 && <li>No user bids yet.</li>}
            {sortedUserBids.map((ub, index) => (
              <UserBidRow
                key={ub.id}
                userBid={ub}
                isDisplayHighest={
                  ub.isHighest === true || (index === 0 && !userBids.some((x) => x.isHighest === true))
                }
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function UserBidRow({
  userBid,
  isDisplayHighest,
}: {
  userBid: UserBid & { bidHistories?: Array<{ old_amount: number; new_amount: number }> };
  isDisplayHighest: boolean;
}) {
  const outcome = userBid.outcome;
  const histories = (userBid as any).bidHistories ?? [];

  return (
    <li
      className="card"
      style={{
        marginBottom: "0.5rem",
        borderLeft: isDisplayHighest ? "4px solid green" : undefined,
        backgroundColor: isDisplayHighest ? "rgba(0,128,0,0.08)" : undefined,
      }}
    >
      <div>
        User: {(userBid as any).user?.name ?? (userBid as any).user?.email ?? userBid.userId ?? "—"} – Amount: {userBid.amount ?? (userBid as any).current_amount ?? "—"}
        {(userBid.placedAt ?? (userBid as any).createdAt) ? (
          <> – Placed: {new Date((userBid.placedAt ?? (userBid as any).createdAt) as string).toLocaleString()}</>
        ) : null}
        {isDisplayHighest && <strong> (Highest)</strong>}
        {outcome === "WIN" && <strong> – WIN</strong>}
        {outcome === "LOSE" && <span> – LOSE</span>}
      </div>
      {histories.length > 0 && (
        <div style={{ marginTop: "0.5rem", fontSize: "0.9em", color: "#666" }}>
          Edit history: {histories.map((h: any, i: number) => (
            <span key={i}>${Number(h.old_amount)} → ${Number(h.new_amount)}{i < histories.length - 1 ? "; " : ""}</span>
          ))}
        </div>
      )}
    </li>
  );
}
