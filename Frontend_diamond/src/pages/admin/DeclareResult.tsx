import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useBids } from "../../hooks/useBids";
import "../../styles/layout.css";

export default function DeclareResult() {
  const { bidId } = useParams<{ bidId: string }>();
  const { declareResult, error, clearError } = useBids();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleDeclare = async () => {
    if (!bidId) return;
    clearError();
    setLoading(true);
    try {
      await declareResult(bidId).unwrap();
      setDone(true);
    } catch {
      // error from slice
    } finally {
      setLoading(false);
    }
  };

  if (!bidId) return null;

  return (
    <div>
      <div className="page-header">
        <h2>Declare result for bid {bidId}</h2>
        <Link to="/admin/diamonds">← Diamonds</Link>
      </div>
      {done && (
        <div className="alert-success">Result declared. Backend is the source of truth for winner.</div>
      )}
      {error && <div className="alert-error">{error}</div>}
      {!done && (
        <p>
          This will close the bid and compute the winner on the backend.
          <br />
          <button type="button" onClick={handleDeclare} disabled={loading}>
            {loading ? "Declaring…" : "Declare result"}
          </button>
        </p>
      )}
    </div>
  );
}
