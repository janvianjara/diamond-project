import { useEffect, useState, memo, useCallback } from "react";
import { Link } from "react-router-dom";
import { useUserBids } from "../../hooks/useUserBids";
import type { Bid } from "../../utils/types";
import "../../styles/layout.css";

/** User: view active bids; place or edit bid (link disabled after end time) */
const ActiveBidCard = memo(function ActiveBidCard({
  bid,
  hasMyBid,
}: {
  bid: Bid;
  hasMyBid: boolean;
}) {
  const endTime = bid.end_time ?? bid.endTime ?? "";
  const endMs = endTime ? new Date(endTime).getTime() : 0;
  const [remaining, setRemaining] = useState(() => Math.max(0, endMs - Date.now()));

  useEffect(() => {
    const t = setInterval(() => {
      setRemaining(() => Math.max(0, endMs - Date.now()));
    }, 1000);
    return () => clearInterval(t);
  }, [endMs]);

  const isEnded = remaining <= 0;
  const min = Math.floor(remaining / 60000);
  const sec = Math.floor((remaining % 60000) / 1000);

  const diamondName = (bid as any).diamond?.name ?? bid.diamond?.name ?? bid.diamondId ?? bid.diamond_id ?? "—";
  const myAmount = (bid as any).userBidAmount;
  const basePrice = (bid as any).base_bid_price ?? (bid as any).baseBidPrice;

  return (
    <li className="card bid-card">
      <div style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.5rem" }}>
        {diamondName}
      </div>
      {basePrice != null && (
        <div style={{ color: "var(--text-muted)", marginBottom: "0.25rem" }}>
          Base: ${Number(basePrice).toFixed(2)}
        </div>
      )}
      <div style={{ color: "var(--text-muted)", marginBottom: "0.5rem" }}>
        Ends: {endTime ? new Date(endTime).toLocaleString() : "—"}
      </div>
      <div className="bid-card-timer">
        {isEnded ? (
          <span className="badge badge-closed">Ended</span>
        ) : (
          <span>{min}m {sec}s</span>
        )}
      </div>
      {hasMyBid && myAmount != null && (
        <div style={{
          marginTop: "0.75rem",
          padding: "0.5rem 0.75rem",
          background: "rgba(0, 201, 167, 0.15)",
          borderRadius: "8px",
          display: "inline-block",
        }}>
          Your bid: <strong style={{ color: "#00c9a7" }}>${Number(myAmount).toFixed(2)}</strong>
        </div>
      )}
      {isEnded ? (
        <div style={{ marginTop: "1rem", color: "var(--text-muted)" }}>Bid closed</div>
      ) : (
        <div style={{ marginTop: "1rem" }}>
          <Link to={`/user/bids/${bid.id}`} className="bid-card-cta">
            {hasMyBid ? "Edit bid" : "Place bid"}
          </Link>
        </div>
      )}
    </li>
  );
});

export default function ActiveBids() {
  const { activeBids, myBids, loading, error, fetchActiveBids, fetchMyBids } = useUserBids();

  useEffect(() => {
    fetchActiveBids();
    fetchMyBids();
  }, []);

  const loadData = useCallback(() => {
    fetchActiveBids();
    fetchMyBids();
  }, [fetchActiveBids, fetchMyBids]);

  const hasMyBid = useCallback(
    (bidId: string) =>
      myBids.some((b) => (b.bidId ?? (b as any).bid_id) === bidId) ||
      activeBids.some((b) => b.id === bidId && (b as any).userBidAmount != null),
    [myBids, activeBids]
  );

  if (loading && activeBids.length === 0) {
    return (
      <div className="active-bids-page">
        <div className="loading">Loading active bids…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="active-bids-page">
        <div className="alert-error">{error}</div>
        <button type="button" onClick={loadData} disabled={loading}>
          {loading ? "Retrying…" : "Try again"}
        </button>
      </div>
    );
  }

  return (
    <div className="active-bids-page">
      <div className="page-header" style={{ marginBottom: "1.5rem" }}>
        <h2>Active Bids</h2>
        <button type="button" onClick={loadData} disabled={loading}>
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>
      <ul className="card-list">
        {activeBids.length === 0 && (
          <li className="card" style={{ textAlign: "center", padding: "2.5rem" }}>
            <div style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>
              No active bids right now.
            </div>
            <div style={{ color: "var(--text-muted)", marginBottom: "1rem", fontSize: "0.9rem" }}>
              Active bids appear here when an admin activates them. Check back later or contact the admin.
            </div>
            <button type="button" onClick={loadData} disabled={loading}>
              Refresh
            </button>
          </li>
        )}
        {activeBids.map((bid) => (
          <ActiveBidCard key={bid.id} bid={bid} hasMyBid={hasMyBid(bid.id)} />
        ))}
      </ul>
    </div>
  );
}
