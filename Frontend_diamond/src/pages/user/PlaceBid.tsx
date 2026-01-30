import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useUserBids } from "../../hooks/useUserBids";
import "../../styles/layout.css";

export default function PlaceBid() {
  const { bidId } = useParams<{ bidId: string }>();
  const navigate = useNavigate();
  const {
    activeBids,
    myBids,
    loading,
    error,
    fetchActiveBids,
    fetchMyBids,
    placeBid,
    editBid,
    clearError,
  } = useUserBids();
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const bid = activeBids.find((b) => b.id === bidId);
  const myBid = myBids.find((b) => (b.bidId ?? (b as any).bid_id) === bidId);

  useEffect(() => {
    fetchActiveBids();
    fetchMyBids();
  }, [fetchActiveBids, fetchMyBids]);

  useEffect(() => {
    const amt = myBid
      ? myBid.amount ?? (myBid as any).current_amount
      : (bid as any)?.userBidAmount;
    if (amt != null && amount === "") {
      setAmount(String(amt));
    }
  }, [myBid, bid]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!bidId) return;
      clearError();
      const num = Number(amount);
      if (Number.isNaN(num) || num < 0) return;
      setSubmitting(true);
      try {
        if (myBid) {
          await editBid(bidId, num).unwrap();
        } else {
          await placeBid(bidId, num).unwrap();
        }
        navigate("/user/bids");
      } catch {
        // error from slice
      } finally {
        setSubmitting(false);
      }
    },
    [bidId, amount, myBid, placeBid, editBid, navigate, clearError]
  );

  if (!bidId) return null;
  if (loading && !bid) return <div className="loading">Loading…</div>;
  if (!bid) return <div className="alert-error">Bid not found or not active.</div>;

  const endTime = bid.end_time ?? bid.endTime;
  const isEnded = endTime ? new Date(endTime).getTime() <= Date.now() : true;

  return (
    <div>
      <div className="page-header">
        <h2>Place / Edit bid – {bid.diamond?.name ?? bid.diamondId ?? bid.diamond_id}</h2>
        <div className="nav-links">
          <Link to="/user/bids">← Active bids</Link>
          {myBid && <Link to={`/user/bids/${bidId}/history`}>View bid history</Link>}
        </div>
      </div>
      {isEnded && <div className="alert-error">This bid has ended.</div>}
      {error && <div className="alert-error">{error}</div>}
      {!isEnded && (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={myBid ? String(myBid.amount) : ""}
              required
            />
            {myBid && <p>Current bid: {myBid.amount}</p>}
          </div>
          <div className="form-actions">
            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting…" : myBid ? "Update bid" : "Place bid"}
            </button>
            <button type="button" onClick={() => navigate("/user/bids")}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
