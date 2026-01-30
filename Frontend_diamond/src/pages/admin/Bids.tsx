import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useBids } from "../../hooks/useBids";
import { useDiamonds } from "../../hooks/useDiamonds";
import "../../styles/layout.css";

/** Admin: list bids for a diamond (DRAFT / ACTIVE / CLOSED), link to create bid and to BidDetails */
export default function Bids() {
  const { diamondId } = useParams<{ diamondId: string }>();
  const { bids, loading, error, fetchAdminBids } = useBids(diamondId ?? "");
  const { diamonds, fetchDiamonds } = useDiamonds();

  useEffect(() => {
    fetchAdminBids();
  }, [fetchAdminBids]);

  useEffect(() => {
    fetchDiamonds();
  }, [fetchDiamonds]);

  const diamond = diamonds.find((d) => d.id === diamondId);

  if (!diamondId) return null;
  if (loading && bids.length === 0) return <div className="loading">Loading bids…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Bids – {diamond?.name ?? diamondId}</h2>
        <div className="nav-links">
          <Link to="/admin/diamonds">← Diamonds</Link>
          <Link to={`/admin/diamonds/${diamondId}/bids/create`}>Create bid</Link>
        </div>
      </div>
      <ul className="card-list">
        {bids.length === 0 && <li className="card">No bids for this diamond.</li>}
        {bids.map((bid) => {
          const start = bid.start_time ?? bid.startTime;
          const end = bid.end_time ?? bid.endTime;
          return (
          <li key={bid.id} className="card">
            <div>
              Start: {start ? new Date(start).toLocaleString() : "—"} – End:{" "}
              {end ? new Date(end).toLocaleString() : "—"}
            </div>
            <div>Status: {bid.status}</div>
            {bid.resultDeclared && <div>Result declared {bid.winnerId ? `– Winner: ${bid.winnerId}` : ""}</div>}
            <div style={{ marginTop: "0.5rem" }}>
              <Link to={`/admin/bids/${bid.id}`}>View details</Link>
            </div>
          </li>
          );
        })}
      </ul>
    </div>
  );
}
