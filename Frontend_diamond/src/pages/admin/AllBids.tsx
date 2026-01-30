import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useBids } from "../../hooks/useBids";
import type { Bid } from "../../utils/types";
import "../../styles/layout.css";

/** Normalize bid fields (API may return snake_case or camelCase) */
function bidDisplay(b: Bid) {
  return {
    id: b.id,
    diamondId: b.diamondId ?? b.diamond_id ?? "",
    baseBidPrice: b.base_bid_price ?? b.baseBidPrice ?? 0,
    startTime: b.start_time ?? b.startTime ?? "",
    endTime: b.end_time ?? b.endTime ?? "",
    status: b.status,
    createdBy: b.created_by ?? "",
    diamond: b.diamond,
  };
}

/** Admin: page that shows all bids (matches Sequelize Bid model) */
export default function AllBids() {
  const { allBids, loading, error, fetchAdminBids } = useBids();

  useEffect(() => {
    fetchAdminBids();
  }, [fetchAdminBids]);

  if (loading && allBids.length === 0) return <div className="loading">Loading bids…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  const StatusBadge = ({ status }: { status: string }) => (
    <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>
  );

  return (
    <div>
      <div className="page-header">
        <h2>All bids</h2>
        <Link to="/admin/diamonds">View diamonds</Link>
      </div>
      <div className="table-wrap">
        {allBids.length === 0 ? (
          <div className="card">No bids yet.</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Bid</th>
                <th>Diamond</th>
                <th>Base price</th>
                <th>Start</th>
                <th>End</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {allBids.map((b) => {
                const d = bidDisplay(b);
                return (
                  <tr key={b.id}>
                    <td>{d.id.slice(0, 8)}…</td>
                    <td>{d.diamond?.name ?? d.diamondId}</td>
                    <td>${Number(d.baseBidPrice).toFixed(2)}</td>
                    <td>{d.startTime ? new Date(d.startTime).toLocaleString() : "—"}</td>
                    <td>{d.endTime ? new Date(d.endTime).toLocaleString() : "—"}</td>
                    <td><StatusBadge status={d.status} /></td>
                    <td>
                      <Link to={`/admin/bids/${b.id}`}>Details</Link>
                      {" · "}
                      <Link to={`/admin/diamonds/${d.diamondId}/bids`}>Diamond bids</Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
