import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDiamonds } from "../../hooks/useDiamonds";
import "../../styles/layout.css";

/** Admin: list diamonds, link to create and to bids per diamond */
export default function Diamonds() {
  const { diamonds, loading, error, fetchDiamonds } = useDiamonds();

  useEffect(() => {
    fetchDiamonds();
  }, [fetchDiamonds]);

  if (loading && diamonds.length === 0) return <div className="loading">Loading diamonds…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Diamonds</h2>
        <Link to="/admin/diamonds/create">Create diamond</Link>
      </div>
      <ul className="card-list">
        {diamonds.length === 0 && <li className="card">No diamonds yet.</li>}
        {diamonds.map((d) => (
          <li key={d.id} className="card">
            <strong>{d.name}</strong> – Base: {(d as any).base_price ?? d.basePrice}
            {d.description && <p>{d.description}</p>}
            <Link to={`/admin/diamonds/${d.id}/bids`}>View bids</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
