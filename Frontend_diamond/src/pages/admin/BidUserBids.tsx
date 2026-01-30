import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useBids } from "../../hooks/useBids";
import "../../styles/layout.css";

export default function BidUserBids() {
  const { bidId } = useParams<{ bidId: string }>();
  const { userBids, loading, error, fetchUserBidsForBid } = useBids();

  useEffect(() => {
    if (bidId) fetchUserBidsForBid(bidId);
  }, [bidId, fetchUserBidsForBid]);

  if (!bidId) return null;
  if (loading && userBids.length === 0) return <div className="loading">Loading user bids…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h2>User bids for bid {bidId}</h2>
        <Link to="/admin/diamonds">← Diamonds</Link>
      </div>
      <ul className="card-list">
        {userBids.length === 0 && <li className="card">No user bids yet.</li>}
        {userBids.map((ub) => (
          <li key={ub.id} className="card">
            User: {ub.userId} – Amount: {ub.amount} – Placed:{" "}
            {new Date(ub.placedAt).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
