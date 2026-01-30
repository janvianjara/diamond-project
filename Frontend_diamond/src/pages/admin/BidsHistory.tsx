import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import "../../styles/layout.css";

interface BidHistoryEntry {
  old_amount: number;
  new_amount: number;
}

interface UserBidHistory {
  id: string;
  userId: string;
  bidId: string;
  amount: number;
  user: { id: string; name?: string; email?: string } | null;
  diamondName: string;
  bidStatus: string;
  bidEndTime: string;
  bidHistories: BidHistoryEntry[];
}

/** Admin: /admin/bids/history – all user bids across all auctions */
export default function BidsHistory() {
  const [bids, setBids] = useState<UserBidHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await api.get("/admin/bids/history");
        setBids(Array.isArray(data) ? data : []);
      } catch (err: any) {
        setError(err.response?.data?.message ?? "Failed to load bid history");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <div className="loading">Loading bid history…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  const StatusBadge = ({ status }: { status: string }) => (
    <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>
  );

  return (
    <div>
      <div className="page-header">
        <h2>All Bids History</h2>
        <Link to="/admin/bids">View auctions</Link>
      </div>

      {!bids || bids.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
          No bids placed yet by any user.
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Diamond</th>
                <th>Current Bid</th>
                <th>Bid Status</th>
                <th>Edit History</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bids.map((b) => (
                <tr key={b.id}>
                  <td>{b.user?.name ?? b.user?.email ?? b.userId}</td>
                  <td><strong>{b.diamondName}</strong></td>
                  <td>${Number(b.amount).toFixed(2)}</td>
                  <td><StatusBadge status={b.bidStatus} /></td>
                  <td>
                    {!b.bidHistories || b.bidHistories.length === 0 ? (
                      <span style={{ color: "var(--text-muted)" }}>No edits</span>
                    ) : (
                      <div style={{ fontSize: "0.85rem" }}>
                        {b.bidHistories.map((h, i) => (
                          <div key={i}>
                            ${Number(h.old_amount).toFixed(2)} → ${Number(h.new_amount).toFixed(2)}
                          </div>
                        ))}
                      </div>
                    )}
                  </td>
                  <td>
                    <Link to={`/admin/bids/${b.bidId}`}>View auction</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
