import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { useBids } from "../../hooks/useBids";
import { useDiamonds } from "../../hooks/useDiamonds";
import type { Bid } from "../../utils/types";
import "../../styles/layout.css";

export default function DiamondBids() {
  const { diamondId } = useParams<{ diamondId: string }>();
  const { bids, loading, error, fetchAdminBids, activateBid } = useBids(diamondId ?? "");
  const { diamonds, fetchDiamonds } = useDiamonds();
  const [activatingId, setActivatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchAdminBids();
  }, [fetchAdminBids]);

  useEffect(() => {
    fetchDiamonds();
  }, [fetchDiamonds]);

  const handleActivate = useCallback(
    async (bid: Bid) => {
      if (bid.status !== "DRAFT") return;
      setActivatingId(bid.id);
      try {
        await activateBid(bid.id);
      } finally {
        setActivatingId(null);
      }
    },
    [activateBid]
  );

  const diamond = diamonds.find((d) => d.id === diamondId);

  if (!diamondId) return null;
  if (loading && bids.length === 0) return <div className="loading">Loading bids…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Bids for diamond: {diamond?.name ?? diamondId}</h2>
        <div className="nav-links">
          <Link to="/admin/diamonds">← Diamonds</Link>
          <Link to="/admin/bids">All bids</Link>
          <Link to={`/admin/diamonds/${diamondId}/bids/create`}>Create bid</Link>
        </div>
      </div>
      <ul className="card-list">
        {bids.length === 0 && <li className="card">No bids for this diamond.</li>}
        {bids.map((bid) => {
          const start = bid.start_time ?? bid.startTime ?? "";
          const end = bid.end_time ?? bid.endTime ?? "";
          return (
          <li key={bid.id} className="card">
            <div>
              Start: {start ? new Date(start).toLocaleString() : "—"} – End:{" "}
              {end ? new Date(end).toLocaleString() : "—"}
            </div>
            <div>Status: <span className={`badge badge-${bid.status.toLowerCase()}`}>{bid.status}</span></div>
            <div className="form-actions" style={{ marginTop: "0.5rem" }}>
              {bid.status === "DRAFT" && (
                <button
                  type="button"
                  disabled={!!activatingId}
                  onClick={() => handleActivate(bid)}
                >
                  {activatingId === bid.id ? "Activating…" : "Activate bid"}
                </button>
              )}
              <Link to={`/admin/bids/${bid.id}`}>View details / User bids / Declare result</Link>
            </div>
          </li>
          );
        })}
      </ul>
    </div>
  );
}
