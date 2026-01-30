import { useEffect } from "react";
import { useUserBids } from "../../hooks/useUserBids";
import "../../styles/layout.css";

/** User: bid edit history – read-only list of placed/edited bids (backend controls data) */
export default function BidHistory() {
  const { myBids, activeBids, loading, error, fetchMyBids, fetchActiveBids } = useUserBids();

  useEffect(() => {
    fetchMyBids();
    fetchActiveBids();
  }, [fetchMyBids, fetchActiveBids]);

  const getDiamondName = (bidId: string) => {
    const active = activeBids.find((b) => b.id === bidId);
    return active?.diamond?.name ?? undefined;
  };

  if (loading && myBids.length === 0) return <div className="loading">Loading bid history…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <h2>Bid history</h2>
      <p style={{ color: "var(--muted, #666)", marginBottom: "1rem" }}>
        Read-only list of your bid activity.
      </p>
      <ul className="card-list">
        {myBids.length === 0 && <li className="card">No bids yet.</li>}
        {myBids.map((ub) => (
          <li key={ub.id} className="card">
            <div>
              <strong>{ub.diamondName ?? getDiamondName(ub.bidId) ?? `Bid ${ub.bidId}`}</strong>
            </div>
            <div>Amount: {ub.amount}</div>
            <div>Placed: {new Date(ub.placedAt).toLocaleString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
