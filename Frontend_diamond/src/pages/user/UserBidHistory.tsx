import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useUserBids } from "../../hooks/useUserBids";
import "../../styles/layout.css";

/** User: /user/bids/:bidId/history – read-only history for one bid */
export default function UserBidHistory() {
  const { bidId } = useParams<{ bidId: string }>();
  const { myBids, activeBids, loading, error, fetchMyBids, fetchActiveBids } = useUserBids();

  useEffect(() => {
    fetchMyBids();
    fetchActiveBids();
  }, [fetchMyBids, fetchActiveBids]);

  const forBid = bidId ? myBids.filter((b) => (b.bidId ?? (b as any).bid_id) === bidId) : [];
  const bid = activeBids.find((b) => b.id === bidId);
  const diamondName = bid?.diamond?.name ?? (bid as any)?.diamond?.name ?? bidId;
  const userBid = forBid[0];
  const histories = (userBid as any)?.bidHistories ?? [];

  if (!bidId) return null;
  if (loading && myBids.length === 0 && activeBids.length === 0) return <div className="loading">Loading…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Bid history – {diamondName}</h2>
        <Link to={`/user/bids/${bidId}`}>← Back to bid</Link>
        <Link to="/user/bids">Active bids</Link>
      </div>
      <p style={{ color: "var(--muted, #666)", marginBottom: "1rem" }}>Edit history for your bid.</p>
      <ul className="card-list">
        {!userBid && <li className="card">No bid placed for this auction yet.</li>}
        {userBid && (
          <>
            <li className="card">
              <strong>Current bid:</strong> ${Number(userBid.amount ?? (userBid as any).current_amount ?? 0).toFixed(2)}
            </li>
            {histories.length === 0 && <li className="card" style={{ color: "#666" }}>No edits yet (original bid only).</li>}
            {histories.map((h: any, i: number) => (
              <li key={i} className="card">
                Edit: ${Number(h.old_amount).toFixed(2)} → ${Number(h.new_amount).toFixed(2)}
              </li>
            ))}
          </>
        )}
      </ul>
    </div>
  );
}
