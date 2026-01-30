import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useUserBids } from "../../hooks/useUserBids";
import "../../styles/layout.css";

/** User: list of my bids with edit history */
export default function MyBids() {
  const { myBids, activeBids, loading, error, fetchMyBids, fetchActiveBids } = useUserBids();

  useEffect(() => {
    fetchMyBids();
    fetchActiveBids();
  }, []);

  const getBidInfo = (bId: string) => {
    const active = activeBids.find((b) => b.id === bId);
    const myBid = myBids.find((b) => (b.bidId ?? (b as any).bid_id) === bId) as any;
    const bidFromMyBid = myBid?.Bid ?? myBid?.bid;
    const diamondName = active?.diamond?.name ?? bidFromMyBid?.Diamond?.name ?? bidFromMyBid?.diamond?.name;
    const endTime = active?.end_time ?? active?.endTime ?? bidFromMyBid?.end_time ?? bidFromMyBid?.endTime;
    const bidStatus = active?.status ?? bidFromMyBid?.status;
    return {
      diamondName,
      endTime,
      bidStatus,
      isActive: bidStatus === "ACTIVE",
      isBeforeEnd: endTime ? new Date(endTime).getTime() > Date.now() : false,
    };
  };

  if (loading && myBids.length === 0) return <div className="loading">Loading your bids…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h2>My Bids</h2>
        <Link to="/user/results">View results</Link>
      </div>
      
      {myBids.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
          <p>You have not placed any bids yet.</p>
          <Link to="/user/bids" style={{ marginTop: "1rem", display: "inline-block" }}>
            Browse active bids
          </Link>
        </div>
      ) : (
        <ul className="card-list">
          {myBids.map((ub) => {
            const bidId = ub.bidId ?? (ub as any).bid_id;
            const info = getBidInfo(bidId);
            const diamondName = (ub as any).diamondName ?? info.diamondName ?? "Unknown Diamond";
            const canEdit = info.isActive && info.isBeforeEnd;
            const histories = (ub as any).bidHistories ?? [];
            const amount = Number(ub.amount ?? (ub as any).current_amount ?? 0);

            return (
              <li key={ub.id} className="card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                  <div>
                    <strong style={{ fontSize: "1.1rem" }}>{diamondName}</strong>
                    {info.bidStatus && (
                      <span className={`badge badge-${info.bidStatus.toLowerCase()}`} style={{ marginLeft: "0.5rem" }}>
                        {info.bidStatus}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--accent-blue)" }}>
                    ${amount.toFixed(2)}
                  </div>
                </div>
                
                {info.endTime && (
                  <div style={{ color: "var(--text-muted)", marginBottom: "0.5rem" }}>
                    {info.isBeforeEnd ? "Ends" : "Ended"}: {new Date(info.endTime).toLocaleString()}
                  </div>
                )}

                {/* Edit History */}
                {histories.length > 0 && (
                  <div style={{ marginTop: "0.75rem", padding: "0.75rem", background: "var(--bg-secondary)", borderRadius: "8px" }}>
                    <div style={{ fontWeight: 500, marginBottom: "0.5rem", fontSize: "0.9rem" }}>Edit History:</div>
                    {histories.map((h: any, i: number) => (
                      <div key={i} style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        ${Number(h.old_amount).toFixed(2)} → ${Number(h.new_amount).toFixed(2)}
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
                  {canEdit ? (
                    <Link to={`/user/bids/${bidId}`} className="btn-link">Edit bid</Link>
                  ) : (
                    <span style={{ color: "var(--text-muted)" }}>
                      {info.bidStatus === "CLOSED" ? "Auction ended" : "Cannot edit"}
                    </span>
                  )}
                  <Link to={`/user/bids/${bidId}/history`} style={{ color: "var(--text-muted)" }}>
                    View full history
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
