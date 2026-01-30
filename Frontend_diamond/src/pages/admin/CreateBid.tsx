import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useBids } from "../../hooks/useBids";
import { useDiamonds } from "../../hooks/useDiamonds";
import "../../styles/layout.css";

/** Admin: create a bid for a diamond (initial status = DRAFT) */
export default function CreateBid() {
  const { diamondId } = useParams<{ diamondId: string }>();
  const navigate = useNavigate();
  const { createBid, createLoading, error, clearError, fetchAdminBids } = useBids();
  const { diamonds, fetchDiamonds } = useDiamonds();
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [baseBidPrice, setBaseBidPrice] = useState("");

  useEffect(() => {
    fetchDiamonds();
  }, [fetchDiamonds]);

  const diamond = diamonds.find((d) => d.id === diamondId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!diamondId) return;
    clearError();
    const price = Number(baseBidPrice);
    if (!startTime || !endTime || Number.isNaN(price) || price < 0) return;
    try {
      await createBid(diamondId, price, startTime, endTime).unwrap();
      await fetchAdminBids();
      navigate(`/admin/diamonds/${diamondId}/bids`);
    } catch {
      // error set by slice
    }
  };

  if (!diamondId) return null;

  return (
    <div>
      <div className="page-header">
        <h2>Create bid – {diamond?.name ?? diamondId}</h2>
        <Link to={`/admin/diamonds/${diamondId}/bids`}>← Bids</Link>
      </div>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="baseBidPrice">Base bid price</label>
          <input
            id="baseBidPrice"
            type="number"
            min="0"
            step="0.01"
            value={baseBidPrice}
            onChange={(e) => setBaseBidPrice(e.target.value)}
            placeholder={diamond ? String(diamond.basePrice) : ""}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="startTime">Start time</label>
          <input
            id="startTime"
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="endTime">End time</label>
          <input
            id="endTime"
            type="datetime-local"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </div>
        <div className="form-actions">
          <button type="submit" disabled={createLoading}>
            {createLoading ? "Creating…" : "Create bid (DRAFT)"}
          </button>
          <button type="button" onClick={() => navigate(`/admin/diamonds/${diamondId}/bids`)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
